"""Run a flow.

A run holds one or more paths. A path is a task that walks from node to node; a
connection to several nodes splits it. A ``wait_for_all`` node merges paths: it
holds them until no other path of the same run can still arrive there.
"""

from __future__ import annotations

import asyncio
from collections import deque
from collections.abc import Callable, Mapping
from typing import Any

from homeassistant.core import Context, HomeAssistant, callback
from homeassistant.exceptions import ConditionError, HomeAssistantError
from homeassistant.helpers.condition import ConditionChecker
from homeassistant.helpers.condition import (
    async_from_config as async_condition_from_config,
)
from homeassistant.helpers.script import Script, script_stack_cv
from homeassistant.helpers.trace import script_execution_get, trace_clear
import probatio

from .config import FlowConfig, Node, NodeType
from .const import (
    DOMAIN,
    LIMIT_PATHS,
    LOGGER,
    MODE_PARALLEL,
    MODE_RESTART,
    MODE_SINGLE,
    STOP_TIMEOUT,
    STORED_RUNS,
)
from .run_log import Outcome, RunLog, Step


class FlowError(HomeAssistantError):
    """A run cannot go on."""


class _StopRun(Exception):
    """A stop node ended the whole run."""


class FlowRun:
    """One run of a flow."""

    def __init__(self, engine: FlowEngine, context: Context, log: RunLog) -> None:
        """Initialize the run."""
        self._engine = engine
        self._flow = engine.flow
        self._context = context
        self._log = log
        self._group: asyncio.TaskGroup
        # Where every moving path is right now.
        self._active: dict[object, str] = {}
        # Merged variables of the paths that wait at a wait_for_all node.
        self._waiting: dict[str, dict[str, Any]] = {}
        self._waiting_steps: dict[str, Step] = {}
        self._steps = 0

    async def async_run(self, start: str, variables: Mapping[str, Any]) -> None:
        """Run from a node until every path has ended."""
        try:
            async with asyncio.TaskGroup() as self._group:
                self._start_path(start, dict(variables))
        except* _StopRun:
            self._log.finish(Outcome.STOPPED)
        finally:
            for step in self._waiting_steps.values():
                step.finish(Outcome.CANCELLED)

    @callback
    def _start_path(self, node_id: str, variables: dict[str, Any]) -> None:
        """Start a path at a node."""
        if len(self._active) >= LIMIT_PATHS:
            raise FlowError(
                f"stopped at node '{node_id}', more than {LIMIT_PATHS} paths run at"
                " the same time. Is there a loop that keeps splitting?"
            )
        path = object()
        self._active[path] = node_id
        self._group.create_task(
            self._async_walk(path, node_id, variables),
            name=f"flow {self._flow.id} {node_id}",
        )

    async def _async_walk(
        self, path: object, node_id: str, variables: dict[str, Any]
    ) -> None:
        """Follow the connections from a node."""
        # Paths must not share, or write in, the trace of whatever started them.
        script_stack_cv.set([])
        current: str | None = node_id
        while current is not None:
            node = self._flow.nodes[current]
            self._active[path] = current

            if node.type is NodeType.WAIT_FOR_ALL and node.enabled:
                if current not in self._waiting:
                    self._waiting[current] = {}
                    self._waiting_steps[current] = self._log.step(current)
                self._waiting[current].update(variables)
                break

            self._steps += 1
            if self._steps > self._flow.max_steps:
                raise FlowError(
                    f"stopped after {self._flow.max_steps} steps, is there an"
                    " endless loop? Raise max_steps if this is intended"
                )
            with self._log.step_for(current) as step:
                targets, variables = await self._engine.async_execute(
                    node, variables, self._context, step
                )
                for target in targets:
                    self._log.link(current, _port(node, targets), target)
            # Keeps a loop without waiting from blocking Home Assistant.
            await asyncio.sleep(0.05 if self._steps % 50 == 0 else 0)

            current = targets[0] if targets else None
            for target in targets[1:]:
                self._start_path(target, dict(variables))
            if current is not None:
                self._active[path] = current
                # This path may have moved away from a wait_for_all node.
                self._release_waiting()

        del self._active[path]
        self._release_waiting()

    @callback
    def _release_waiting(self) -> None:
        """Let wait_for_all nodes go on when nothing can arrive there anymore."""
        reachable = self._flow.reachable
        for node_id in list(self._waiting):
            others = self._active.values()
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
        variables = self._waiting.pop(node_id)
        self._waiting_steps.pop(node_id).finish(Outcome.DONE)
        LOGGER.debug("Flow '%s': all paths are in at %s", self._flow.alias, node_id)
        for target in self._flow.nodes[node_id].next:
            self._log.link(node_id, "next", target)
            self._start_path(target, dict(variables))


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
        self._queue = asyncio.Lock()
        self.logs: deque[RunLog] = deque(maxlen=STORED_RUNS)

    @property
    def runs(self) -> int:
        """Return how many runs are going on, waiting ones included."""
        return len(self._runs)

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
                    max_runs=self.flow.max_steps * max(self.flow.max_runs, 1),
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
            await asyncio.wait(runs, timeout=STOP_TIMEOUT)

    @callback
    def async_start(
        self, start: str, variables: Mapping[str, Any], context: Context
    ) -> bool:
        """Start a run, unless the mode forbids it. Does not wait for it."""
        previous: list[asyncio.Task[None]] = []
        if self._runs:
            if self.flow.mode == MODE_SINGLE:
                LOGGER.warning("Flow '%s' is already running", self.flow.alias)
                return False
            if self.flow.mode == MODE_RESTART:
                previous = list(self._runs)
                for run in previous:
                    run.cancel()
            elif self.runs >= self.flow.max_runs:
                LOGGER.warning(
                    "Flow '%s' already has %s runs", self.flow.alias, self.runs
                )
                return False

        log = RunLog(start, variables.get("trigger") or {})
        self.logs.appendleft(log)
        # A background task: a flow that waits for an hour must not hold up the
        # start of Home Assistant, and it ends when Home Assistant stops.
        task = self.hass.async_create_background_task(
            self._async_run(start, variables, context, previous, log),
            f"flow {self.flow.id}",
            eager_start=False,
        )
        self._runs.append(task)
        task.add_done_callback(self._run_done)
        # Also when it was cancelled before it got to do anything.
        task.add_done_callback(
            lambda task: log.finish(
                Outcome.CANCELLED if task.cancelled() else Outcome.DONE
            )
        )
        return True

    @callback
    def _run_done(self, task: asyncio.Task[None]) -> None:
        """Forget a run that ended."""
        self._runs.remove(task)
        self._on_change()

    async def _async_run(
        self,
        start: str,
        variables: Mapping[str, Any],
        context: Context,
        previous: list[asyncio.Task[None]],
        log: RunLog,
    ) -> None:
        """Run the flow and report what went wrong."""
        if previous:
            await asyncio.wait(previous, timeout=STOP_TIMEOUT)
        run = FlowRun(self, context, log)
        try:
            if self.flow.mode in (MODE_SINGLE, MODE_RESTART, MODE_PARALLEL):
                log.outcome = Outcome.RUNNING
                await run.async_run(start, variables)
            else:
                async with self._queue:
                    log.outcome = Outcome.RUNNING
                    await run.async_run(start, variables)
        except* HomeAssistantError as group:
            # Many paths can run into the same limit at once.
            for error in dict.fromkeys(str(err) for err in _flatten(group)):
                LOGGER.error("Flow '%s' stopped: %s", self.flow.alias, error)
                log.finish(Outcome.ERROR, error)
        except* Exception as group:
            for err in _flatten(group):
                LOGGER.error(
                    "Unexpected error in flow '%s'", self.flow.alias, exc_info=err
                )
                log.finish(Outcome.ERROR, str(err) or type(err).__name__)

    async def async_execute(
        self, node: Node, variables: dict[str, Any], context: Context, step: Step
    ) -> tuple[list[str], dict[str, Any]]:
        """Run one node. Returns where to go and the variables from there on."""
        LOGGER.debug("Flow '%s': at %s", self.flow.alias, node.id)
        if not node.enabled:
            step.finish(Outcome.SKIPPED)
            return node.then or node.next, variables

        trace_clear()
        if node.type is NodeType.CONDITION:
            return self._check(node, variables, step), variables
        if node.type is NodeType.ACTION:
            return await self._async_act(node, variables, context, step)
        if node.type is NodeType.STOP:
            reason = node.config.get("stop") or "no reason given"
            if node.config.get("error"):
                step.finish(Outcome.ERROR, str(reason))
                raise FlowError(f"{reason} (node '{node.id}')")
            LOGGER.debug("Flow '%s' stopped: %s", self.flow.alias, reason)
            step.finish(Outcome.STOPPED)
            raise _StopRun
        step.finish(Outcome.DONE)
        return node.next, variables

    @callback
    def _check(self, node: Node, variables: dict[str, Any], step: Step) -> list[str]:
        """Pick a side of a condition."""
        error = None
        try:
            result = self._conditions[node.id].async_check(variables=variables)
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
        return node.otherwise if result is False else node.then

    async def _async_act(
        self, node: Node, variables: dict[str, Any], context: Context, step: Step
    ) -> tuple[list[str], dict[str, Any]]:
        """Run an action, delay or wait."""
        try:
            result = await self._scripts[node.id].async_run(variables, context)
        except (HomeAssistantError, probatio.Invalid) as err:
            step.add_trace()
            step.finish(Outcome.ERROR, str(err))
            raise FlowError(f"node '{node.id}' failed: {err}") from err
        step.add_trace()
        # Aborted: for example a wait that timed out with continue_on_timeout off.
        if result is None or script_execution_get() == "aborted":
            step.finish(Outcome.STOPPED)
            return [], variables
        step.finish(Outcome.DONE)
        return node.next, dict(result.variables)


def _port(node: Node, targets: list[str]) -> str:
    """Return which side of a node was taken."""
    if node.type is not NodeType.CONDITION:
        return "next"
    return "then" if targets is node.then else "else"


def _flatten(group: BaseExceptionGroup) -> list[BaseException]:
    """Return the errors in a group."""
    errors: list[BaseException] = []
    for err in group.exceptions:
        if isinstance(err, BaseExceptionGroup):
            errors.extend(_flatten(err))
        else:
            errors.append(err)
    return errors
