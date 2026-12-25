"""Run a flow.

A run holds one or more paths. A path is a task that walks from node to node; a
connection to several nodes splits it. A ``wait_for_all`` node merges paths: it
holds them until no other path of the same run can still arrive there.

What comes right behind a trigger and only looks, such as a condition, is done before
there is a run. So a condition that says no does not disturb a run that is going on.
"""

from __future__ import annotations

import asyncio
from collections import deque
from collections.abc import Callable, Mapping
from contextvars import copy_context
from dataclasses import dataclass, field, replace
from itertools import count
from typing import Any

from homeassistant.core import Context, HomeAssistant, callback
from homeassistant.exceptions import (
    ConditionError,
    HomeAssistantError,
    TemplateError,
)
from homeassistant.helpers.condition import ConditionChecker
from homeassistant.helpers.condition import (
    async_from_config as async_condition_from_config,
)
from homeassistant.helpers.script import Script, script_stack_cv
from homeassistant.helpers.template import Template, render_complex
from homeassistant.helpers.trace import script_execution_get, trace_clear
import probatio

from .config import FlowConfig, Node, NodeType
from .const import (
    CONF_ELSE,
    CONF_NEXT,
    CONF_ON_ERROR,
    CONF_REPEAT,
    CONF_THEN,
    CONF_VARIABLES,
    DOMAIN,
    LIMIT_PATHS,
    LOGGER,
    MODE_PARALLEL,
    MODE_QUEUED,
    MODE_RESTART,
    MODE_SINGLE,
    STOP_TIMEOUT,
    STORED_REFUSALS,
    STORED_RUNS,
)
from .run_log import Outcome, RunLog, Step, plain

# Nodes that only look or remember. They can run before there is a run.
_LEAD_IN = (NodeType.TRIGGER, NodeType.CONDITION, NodeType.VARIABLES)
# These run without a pause, so a loop would block Home Assistant.
_LEAD_IN_STEPS = 250
# Not None, because a variable can be None.
_MISSING = object()


class FlowError(HomeAssistantError):
    """A run cannot go on."""


class _StopRun(Exception):
    """The whole run ends, without a problem."""


@dataclass(frozen=True, slots=True)
class _Loop:
    """How far a path is in a repeat node."""

    index: int
    count: int | None
    items: list[Any] | None
    # The `repeat` variable of the loop around this one.
    outer: Any


# Not the time, because two changes can happen at the same moment.
_order = count()


@dataclass(slots=True)
class Path:
    """Where a path is, and what it knows."""

    node: str
    variables: dict[str, Any]
    loops: dict[str, _Loop] = field(default_factory=dict)
    # When each variable was set, so merging keeps the newest value.
    written: dict[str, int] = field(default_factory=dict)

    def fork(self, node: str) -> Path:
        """Return a copy that goes its own way from a node."""
        return Path(node, dict(self.variables), dict(self.loops), dict(self.written))

    def write(self, values: Mapping[str, Any]) -> None:
        """Set variables."""
        stamp = next(_order)
        for key, value in values.items():
            if key not in self.variables or self.variables[key] is not value:
                self.variables[key] = value
                self.written[key] = stamp

    def merge(self, other: Path) -> None:
        """Take over what another path knows."""
        self.loops.update(other.loops)
        for key, value in other.variables.items():
            stamp = other.written.get(key, -1)
            if key not in self.variables or stamp > self.written.get(key, -1):
                self.variables[key] = value
                self.written[key] = stamp


@dataclass(slots=True)
class Start:
    """What a trigger leads to."""

    log: RunLog
    # Empty if there is nothing to run.
    paths: list[Path] = field(default_factory=list)
    steps: int = 0


class FlowRun:
    """One run of a flow."""

    def __init__(self, engine: FlowEngine, context: Context, start: Start) -> None:
        """Initialize the run."""
        self._engine = engine
        self._flow = engine.flow
        self._context = context
        self._log = start.log
        self._start = start
        self._group: asyncio.TaskGroup
        # Where every moving path is right now.
        self._at: dict[int, str] = {}
        # Merged paths at a wait_for_all node.
        self._waiting: dict[str, Path] = {}
        self._waiting_steps: dict[str, Step] = {}
        self._steps = start.steps

    async def async_run(self) -> None:
        """Run until every path has ended."""
        try:
            async with asyncio.TaskGroup() as self._group:
                for path in self._start.paths:
                    self._start_path(path)
        except* _StopRun:
            self._log.finish(Outcome.STOPPED)
        finally:
            # Otherwise the panel shows them as waiting forever.
            for step in self._waiting_steps.values():
                step.finish(Outcome.CANCELLED)

    @callback
    def _start_path(self, path: Path) -> None:
        """Let a path go its way."""
        if len(self._at) >= LIMIT_PATHS:
            raise _too_many_paths(path.node)
        # Before it starts, or a wait_for_all node could go on without it.
        self._at[id(path)] = path.node
        self._group.create_task(
            self._async_walk(path), name=f"flow {self._flow.id} {path.node}"
        )

    async def _async_walk(self, path: Path) -> None:
        """Follow the connections from a node."""
        # Paths must not share, or write in, the trace of whatever started them.
        script_stack_cv.set([])
        key = id(path)
        while True:
            node = self._flow.nodes[path.node]
            if node.type is NodeType.WAIT_FOR_ALL and node.enabled:
                self._wait(path)
                break

            self._steps += 1
            if self._steps > self._flow.max_steps:
                raise FlowError(
                    f"stopped after {self._flow.max_steps} steps, is there an"
                    " endless loop? Raise max_steps if this is intended"
                )
            with self._log.step_for(node.id) as step:
                # Otherwise this node also gets the details of the one before.
                trace_clear()
                port = await self._engine.async_execute(node, path, self._context, step)
                targets = self._engine.follow(node, port, self._log)
            # Keeps a loop without waiting from blocking Home Assistant.
            await asyncio.sleep(0.05 if self._steps % 50 == 0 else 0)

            if not targets:
                break
            for target in targets[1:]:
                self._start_path(path.fork(target))
            path.node = self._at[key] = targets[0]
            # This path may have moved away from a wait_for_all node.
            self._release_waiting()

        del self._at[key]
        self._release_waiting()

    @callback
    def _wait(self, path: Path) -> None:
        """Hold a path at a wait_for_all node."""
        if waiting := self._waiting.get(path.node):
            waiting.merge(path)
        else:
            self._waiting[path.node] = path.fork(path.node)
            self._waiting_steps[path.node] = self._log.step(path.node)

    @callback
    def _release_waiting(self) -> None:
        """Let wait_for_all nodes go on when nothing can arrive there anymore."""
        reachable = self._flow.reachable
        for node_id in list(self._waiting):
            others = self._at.values()
            if any(node_id == at or node_id in reachable[at] for at in others):
                continue
            if any(
                node_id in reachable[at] and node_id not in self._blocks(at)
                for at in self._waiting
                if at != node_id
            ):
                continue
            self._release(node_id)

    def _blocks(self, node_id: str) -> set[str]:
        """Return the waiting nodes that hold up a node as much as it does them.

        Two wait_for_all nodes in one loop would wait for each other forever.
        Only the first one that was reached may hold up the other.
        """
        waiting = list(self._waiting)
        return {
            other
            for other in waiting[: waiting.index(node_id)]
            if node_id in self._flow.reachable[other]
        }

    @callback
    def _release(self, node_id: str) -> None:
        """Go on after a wait_for_all node, as one path."""
        path = self._waiting.pop(node_id)
        self._waiting_steps.pop(node_id).finish(Outcome.DONE)
        LOGGER.debug("Flow '%s': all paths are in at %s", self._flow.alias, node_id)
        node = self._flow.nodes[node_id]
        for target in self._engine.follow(node, CONF_NEXT, self._log):
            self._start_path(path.fork(target))


class FlowEngine:
    """Everything needed to run one flow."""

    def __init__(
        self, hass: HomeAssistant, flow: FlowConfig, on_change: Callable[[], None]
    ) -> None:
        """Initialize the engine."""
        self.hass = hass
        self.flow = flow
        self._on_change = on_change
        self._conditions: dict[str, ConditionChecker] = {}
        self._scripts: dict[str, Script] = {}
        self._runs: list[asyncio.Task[None]] = []
        # A lock lets waiting runs go in the order they came.
        self._queue = asyncio.Lock()
        self._logs: deque[RunLog] = deque(maxlen=STORED_RUNS)
        self._refusals: deque[RunLog] = deque(maxlen=STORED_REFUSALS)

    @property
    def runs(self) -> int:
        """Return how many runs are going on, waiting ones included."""
        return len(self._runs)

    @property
    def logs(self) -> list[RunLog]:
        """Return the last runs, newest first."""
        logs = [*self._logs, *self._refusals]
        return sorted(logs, key=lambda log: log.started, reverse=True)

    async def async_setup(self) -> None:
        """Prepare the nodes."""
        for node in self.flow.nodes.values():
            if node.type is NodeType.CONDITION and node.enabled:
                self._conditions[node.id] = await async_condition_from_config(
                    self.hass, node.config
                )
            elif node.type is NodeType.ACTION:
                self._scripts[node.id] = Script(
                    self.hass,
                    node.config,
                    f"{self.flow.alias}: {node.id}",
                    DOMAIN,
                    logger=LOGGER,
                    # Errors are reported once, by the run.
                    log_exceptions=False,
                    script_mode=MODE_PARALLEL,
                    # Several paths can be at one node, and none of them may be refused.
                    max_runs=self.flow.max_steps * self.flow.max_runs,
                    running_description="flow node",
                )

    async def async_unload(self) -> None:
        """Stop everything and release the nodes."""
        await self.async_stop()
        for condition in self._conditions.values():
            condition.async_unload()
        self._conditions.clear()
        for node_id, script in self._scripts.items():
            try:
                async with asyncio.timeout(STOP_TIMEOUT):
                    await script.async_unload()
            except TimeoutError:
                LOGGER.warning(
                    "Flow '%s': node '%s' does not stop, going on without it",
                    self.flow.alias,
                    node_id,
                )
        self._scripts.clear()

    async def async_stop(self) -> None:
        """Stop all runs."""
        runs = list(self._runs)
        for run in runs:
            run.cancel()
        if runs:
            # Not forever, because Home Assistant can be waiting for this.
            await asyncio.wait(runs, timeout=STOP_TIMEOUT)

    @callback
    def async_prepare(self, start: str, variables: Mapping[str, Any]) -> Start:
        """Look where a trigger leads to, without running anything yet."""
        # In a copy, to leave the trace of whatever fired the trigger alone.
        return copy_context().run(self._prepare, start, dict(variables))

    def _prepare(self, node_id: str, variables: dict[str, Any]) -> Start:
        """Follow the nodes that only look."""
        start = Start(RunLog(node_id, variables.get("trigger") or {}))
        todo = deque([Path(node_id, variables)])
        try:
            while todo:
                path = todo.popleft()
                node = self.flow.nodes[path.node]
                if node.enabled and node.type not in _LEAD_IN:
                    start.paths.append(path)
                    continue
                start.steps += 1
                if start.steps > min(_LEAD_IN_STEPS, self.flow.max_steps):
                    raise FlowError("there is a loop of only conditions")
                with start.log.step_for(node.id) as step:
                    trace_clear()
                    port = self._execute_now(node, path, step)
                    targets = self.follow(node, port, start.log)
                todo.extend(path.fork(target) for target in targets)
                if len(todo) + len(start.paths) > LIMIT_PATHS:
                    raise _too_many_paths(node.id)
        except Exception as err:
            # A broken flow must not disturb what fired the trigger.
            self._report(err, start.log)
            start.paths.clear()
        if not start.paths:
            start.log.finish(Outcome.NOT_STARTED)
            self._refusals.appendleft(start.log)
        return start

    @callback
    def async_start(self, start: Start, context: Context) -> bool:
        """Start a run, unless the mode forbids it. Does not wait for it."""
        previous: list[asyncio.Task[None]] = []
        if self._runs:
            if self.flow.mode == MODE_SINGLE:
                self._log_exceeded("Flow '%s' is already running", self.flow.alias)
                return False
            if self.flow.mode == MODE_RESTART:
                previous = list(self._runs)
                for run in previous:
                    run.cancel()
            elif self.runs >= self.flow.max_runs:
                self._log_exceeded(
                    "Flow '%s' already has %s runs", self.flow.alias, self.runs
                )
                return False

        log = start.log
        self._logs.appendleft(log)
        # A background task: a flow that waits for an hour must not hold up the
        # start of Home Assistant, and it ends when Home Assistant stops.
        task = self.hass.async_create_background_task(
            self._async_run(start, context, previous),
            f"flow {self.flow.id}",
            eager_start=False,
        )
        self._runs.append(task)
        # Also when it was cancelled before it got to do anything.
        task.add_done_callback(
            lambda task: log.finish(
                Outcome.CANCELLED if task.cancelled() else Outcome.DONE
            )
        )
        task.add_done_callback(self._run_done)
        return True

    def _log_exceeded(self, message: str, *args: Any) -> None:
        """Log that a run was refused, as loud as the flow wants."""
        if self.flow.max_exceeded is not None:
            LOGGER.log(self.flow.max_exceeded, message, *args)

    @callback
    def _run_done(self, task: asyncio.Task[None]) -> None:
        """Forget a run that ended."""
        self._runs.remove(task)
        self._on_change()

    async def _async_run(
        self, start: Start, context: Context, previous: list[asyncio.Task[None]]
    ) -> None:
        """Run the flow and report what went wrong."""
        if previous:
            # The old run must not undo what the new one does.
            await asyncio.wait(previous, timeout=STOP_TIMEOUT)
        run = FlowRun(self, context, start)
        try:
            if self.flow.mode == MODE_QUEUED:
                async with self._queue:
                    start.log.outcome = Outcome.RUNNING
                    await run.async_run()
            else:
                start.log.outcome = Outcome.RUNNING
                await run.async_run()
        except* Exception as group:
            self._report(group, start.log)

    def _report(self, problem: Exception, log: RunLog) -> None:
        """Log what went wrong, once for every different error."""
        seen = set()
        for err in _flatten(problem):
            if isinstance(err, HomeAssistantError):
                if str(err) not in seen:
                    LOGGER.error("Flow '%s' stopped: %s", self.flow.alias, err)
            else:
                LOGGER.error(
                    "Unexpected error in flow '%s'", self.flow.alias, exc_info=err
                )
            seen.add(str(err))
            log.finish(Outcome.ERROR, str(err) or type(err).__name__)

    def follow(self, node: Node, port: str | None, log: RunLog) -> list[str]:
        """Return the nodes behind a connection key."""
        if port is None:
            return []
        targets = node.links.get(port, [])
        for target in targets:
            log.link(node.id, port, target)
        return targets

    async def async_execute(
        self, node: Node, path: Path, context: Context, step: Step
    ) -> str | None:
        """Run one node. Returns the connection key to follow."""
        LOGGER.debug("Flow '%s': at %s", self.flow.alias, node.id)
        if node.enabled and node.type is NodeType.ACTION:
            return await self._async_act(node, path, context, step)
        return self._execute_now(node, path, step)

    @callback
    def _execute_now(self, node: Node, path: Path, step: Step) -> str | None:
        """Run a node that does not have to wait for anything."""
        if not node.enabled:
            step.finish(Outcome.SKIPPED)
            # Where it goes if there is nothing wrong.
            return (
                CONF_THEN
                if node.type is NodeType.CONDITION
                else (CONF_ELSE if node.type is NodeType.REPEAT else CONF_NEXT)
            )
        if node.type is NodeType.CONDITION:
            return self._check(node, path, step)
        if node.type is NodeType.VARIABLES:
            return self._set_variables(node, path, step)
        if node.type is NodeType.REPEAT:
            return self._repeat(node, path, step)
        if node.type is NodeType.STOP:
            reason = node.config.get("stop") or "no reason given"
            if node.config.get("error"):
                step.finish(Outcome.ERROR, str(reason))
                raise FlowError(f"{reason} (node '{node.id}')")
            LOGGER.debug("Flow '%s' stopped: %s", self.flow.alias, reason)
            step.finish(Outcome.STOPPED)
            raise _StopRun
        step.finish(Outcome.DONE)
        return CONF_NEXT

    @callback
    def _check(self, node: Node, path: Path, step: Step) -> str:
        """Pick a side of a condition."""
        error = None
        try:
            result = self._conditions[node.id].async_check(variables=path.variables)
        except ConditionError as err:
            # Same choice as an `if` in Home Assistant: cannot tell means no.
            LOGGER.warning(
                "Flow '%s': condition '%s' counts as not met: %s",
                self.flow.alias,
                node.id,
                err,
            )
            result = False
            error = str(err)
        step.add_trace()
        step.finish(Outcome.NO if result is False else Outcome.YES, error)
        # None means that it is disabled deeper down, which counts as met.
        return CONF_ELSE if result is False else CONF_THEN

    @callback
    def _set_variables(self, node: Node, path: Path, step: Step) -> str:
        """Set variables for the rest of the path."""
        try:
            values = node.config[0][CONF_VARIABLES].async_simple_render(path.variables)
        except TemplateError as err:
            return self._failed(node, step, err)
        path.write(values)
        step.details[CONF_VARIABLES] = {"result": plain(values)}
        step.finish(Outcome.DONE)
        return CONF_NEXT

    @callback
    def _repeat(self, node: Node, path: Path, step: Step) -> str:
        """Count, and pick the side for another time or for being done."""
        if (loop := path.loops.get(node.id)) is None:
            total, items = self._times(node, path.variables)
            outer = path.variables.get(CONF_REPEAT, _MISSING)
            loop = _Loop(0, total, items, outer)
        else:
            # Loops inside this one that were left halfway are over now.
            for inner in list(path.loops)[list(path.loops).index(node.id) + 1 :]:
                del path.loops[inner]

        index = loop.index + 1
        total = loop.count
        if total is not None and index > total:
            path.loops.pop(node.id, None)
            # The loop around this one needs its own count back.
            if loop.outer is _MISSING:
                path.variables.pop(CONF_REPEAT, None)
            else:
                path.write({CONF_REPEAT: loop.outer})
            step.details[CONF_REPEAT] = {"result": {"count": total, "finished": True}}
            step.finish(Outcome.DONE)
            return CONF_ELSE

        path.loops[node.id] = replace(loop, index=index)
        state = {"first": index == 1, "index": index}
        if total:
            state["last"] = index == total
        if loop.items is not None and loop.items[index - 1] is not None:
            state["item"] = loop.items[index - 1]
        path.write({CONF_REPEAT: state})
        step.details[CONF_REPEAT] = {"result": plain({**state, "count": total})}
        step.finish(Outcome.YES)
        return CONF_THEN

    @staticmethod
    def _times(
        node: Node, variables: Mapping[str, Any]
    ) -> tuple[int | None, list[Any] | None]:
        """Return how often to repeat, and with what."""
        config = node.config[CONF_REPEAT]
        try:
            if "for_each" in config:
                items = render_complex(config["for_each"], variables)
                if not isinstance(items, list):
                    raise FlowError(f"node '{node.id}': 'for_each' must be a list")
                return len(items), items
            times = config.get("count")
            if isinstance(times, Template):
                times = int(times.async_render(variables))
        except (TemplateError, ValueError) as err:
            raise FlowError(f"node '{node.id}' failed: {err}") from err
        return times, None

    def _failed(self, node: Node, step: Step, err: Exception) -> str:
        """Take the connection for errors, or stop the run if there is none."""
        step.add_trace()
        reason = str(err) or type(err).__name__
        step.finish(Outcome.ERROR, reason)
        if node.links.get(CONF_ON_ERROR):
            LOGGER.warning(
                "Flow '%s': node '%s' failed: %s", self.flow.alias, node.id, reason
            )
            return CONF_ON_ERROR
        raise FlowError(f"node '{node.id}' failed: {reason}") from err

    async def _async_act(
        self, node: Node, path: Path, context: Context, step: Step
    ) -> str:
        """Run an action, delay or wait."""
        try:
            result = await self._scripts[node.id].async_run(path.variables, context)
        except (HomeAssistantError, probatio.Invalid) as err:
            return self._failed(node, step, err)
        except Exception as err:
            # The flow says what to do when this fails, whatever the reason.
            if node.links.get(CONF_ON_ERROR):
                return self._failed(node, step, err)
            raise
        step.add_trace()
        # For example a wait that timed out with continue_on_timeout off.
        if result is None or script_execution_get() == "aborted":
            step.finish(Outcome.STOPPED)
            raise _StopRun
        # Later nodes can use a response, or what a wait found.
        path.write(dict(result.variables))
        if node.links.get(CONF_ELSE) and not path.variables["wait"]["completed"]:
            step.finish(Outcome.NO)
            return CONF_ELSE
        step.finish(Outcome.DONE)
        return CONF_NEXT


def _too_many_paths(node_id: str) -> FlowError:
    """Return the error for a flow that keeps splitting."""
    return FlowError(
        f"stopped, more than {LIMIT_PATHS} paths run at the same time. Is there a"
        f" loop that keeps splitting? It was at node '{node_id}'"
    )


def _flatten(err: BaseException) -> list[Exception]:
    """Return the errors in a group."""
    if isinstance(err, BaseExceptionGroup):
        return [item for part in err.exceptions for item in _flatten(part)]
    return [err] if isinstance(err, Exception) else []
