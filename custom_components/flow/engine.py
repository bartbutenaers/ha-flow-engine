"""Decides what happens when a trigger fires: start a run, wait, or refuse.

The first nodes behind a trigger are often conditions. Those are checked before there is
a run. So a condition that says no does not disturb a run that is going on, which
matters with `mode: restart`.

The walk from node to node, once a run has started, is in run.py.
"""

import asyncio
from collections import deque
from collections.abc import Callable, Mapping
from contextvars import copy_context
from functools import partial
import logging
from typing import Any

from homeassistant.core import Context, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.trace import trace_clear

from .config import FlowConfig
from .const import (
    LIMIT_PATHS,
    LOGGER,
    MODE_QUEUED,
    MODE_RESTART,
    MODE_SINGLE,
    STOP_TIMEOUT,
    STORED_REFUSALS,
    STORED_RUNS,
)
from .errors import FlowError
from .nodes import Node, NodeKind
from .path import Path
from .run import FlowRun, Start, too_many_paths
from .run_log import Outcome, RunLog, Step

# How many nodes may be handled before there is a run. Nothing pauses in between, so a
# loop of only conditions would otherwise block Home Assistant.
_LEAD_IN_STEPS = 250


class FlowEngine:
    """Runs one flow, and keeps track of its runs. Every FlowEntity has one."""

    def __init__(
        self, hass: HomeAssistant, flow: FlowConfig, on_change: Callable[[], None]
    ) -> None:
        """Initialize the engine."""
        self.hass = hass
        self.flow = flow
        # Tells the entity that a run ended, so that it shows that.
        self._on_change = on_change
        # The nodes that are ready to run, by their id.
        self._nodes: dict[str, NodeKind] = {}
        # The runs that are going on, and those that wait for their turn.
        self._runs: list[asyncio.Task[None]] = []
        # For `mode: queued`. Every run waits for this lock, and a lock lets them
        # through in the order in which they came.
        self._queue = asyncio.Lock()
        self._logs: deque[RunLog] = deque(maxlen=STORED_RUNS)
        self._refusals: deque[RunLog] = deque(maxlen=STORED_REFUSALS)

    @property
    def runs(self) -> int:
        """Return how many runs there are now, including those that wait for their turn."""
        return len(self._runs)

    @property
    def logs(self) -> list[RunLog]:
        """Return what happened lately, newest first. For the panel."""
        logs = [*self._logs, *self._refusals]
        return sorted(logs, key=lambda log: log.started, reverse=True)

    async def async_setup(self) -> None:
        """Prepare all nodes once, so that a run does not have to.

        Called by the entity when it is added. Disabled nodes are left out.
        """
        for node in self.flow.nodes.values():
            if node.enabled:
                prepared = node.kind(node, self.flow)
                await prepared.async_setup(self.hass)
                self._nodes[node.id] = prepared

    async def async_unload(self) -> None:
        """Stop all runs, and let every node clean up what it prepared.

        Called by the entity when it is removed.
        """
        await self.async_stop()
        for node_id, node in self._nodes.items():
            try:
                async with asyncio.timeout(STOP_TIMEOUT):
                    await node.async_unload()
            except TimeoutError:
                LOGGER.warning(
                    "Flow '%s': node '%s' does not stop, going on without it",
                    self.flow.alias,
                    node_id,
                )
        self._nodes.clear()

    async def async_stop(self) -> None:
        """Stop all runs. Also called when somebody switches the flow off."""
        runs = list(self._runs)
        for run in runs:
            run.cancel()
        if runs:
            # Not forever: a run that refuses to stop would hold up a reload, or
            # whatever else is waiting for this.
            await asyncio.wait(runs, timeout=STOP_TIMEOUT)

    @callback
    def async_prepare(self, start: str, variables: Mapping[str, Any]) -> Start:
        """Handle a trigger, up to the first nodes that really do something.

        Called by the entity. Conditions and variables are done here. Returns the nodes
        where a run has to start. When there are none, there is nothing to run.
        """
        # Our conditions write notes in the trace of Home Assistant. An automation that
        # fired this trigger has a trace too, and with a copy ours does not end up in
        # that.
        return copy_context().run(self._prepare, start, dict(variables))

    def _prepare(self, node_id: str, variables: dict[str, Any]) -> Start:
        """Do the work of async_prepare."""
        start = Start(RunLog(node_id, variables.get("trigger") or {}))
        todo = deque([Path(node_id, variables)])
        try:
            while todo:
                path = todo.popleft()
                node = self.flow.nodes[path.node]
                # This one does something, so from here on it is up to a run.
                if node.enabled and not node.kind.lead_in:
                    start.paths.append(path)
                    continue
                start.steps += 1
                if start.steps > min(_LEAD_IN_STEPS, self.flow.max_steps):
                    raise FlowError("condition_loop")  # noqa: TRY301
                with start.log.step_for(node.id) as step:
                    trace_clear()
                    port = self._skipped(node, step)
                    if port is None:
                        port = self._nodes[node.id].run(path, step)
                    targets = self.follow(node, port, start.log)
                todo.extend(path.fork(target) for target in targets)
                if len(todo) + len(start.paths) > LIMIT_PATHS:
                    raise too_many_paths(node.id)  # noqa: TRY301
        except Exception as err:  # noqa: BLE001
            # Report it here. Otherwise the error goes to whoever fired the trigger, who
            # has nothing to do with it.
            self._report(err, start.log)
            start.paths.clear()
        if not start.paths:
            start.log.finish(Outcome.NOT_STARTED)
            self._refusals.appendleft(start.log)
            LOGGER.debug("Flow '%s': nothing to run", self.flow.alias)
        return start

    @callback
    def async_start(self, start: Start, context: Context) -> bool:
        """Start a run, unless the mode forbids it. Returns if it started.

        Called by the entity. It does not wait until the run is done, because that can
        take hours.
        """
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
        LOGGER.debug(
            "Flow '%s' run %s: starts, mode %s, now %s runs",
            self.flow.alias,
            log.short_id,
            self.flow.mode,
            self.runs,
        )
        # A callback and not the last line of _async_run, because a run that is stopped
        # before it could begin never gets there.
        task.add_done_callback(partial(self._run_done, log))
        return True

    def _log_exceeded(self, message: str, *args: Any) -> None:
        """Log that a run was refused, as loud as the flow wants."""
        # Silent is only for the normal log, or nobody could find out why nothing happens.
        level = self.flow.max_exceeded
        LOGGER.log(logging.DEBUG if level is None else level, message, *args)

    @callback
    def _run_done(self, log: RunLog, task: asyncio.Task[None]) -> None:
        """Close a run that ended, for whatever reason. Called when its task is done."""
        log.finish(Outcome.CANCELLED if task.cancelled() else Outcome.DONE)
        LOGGER.debug(
            "Flow '%s' run %s: ends, %s", self.flow.alias, log.short_id, log.outcome
        )
        self._runs.remove(task)
        self._on_change()

    async def _async_run(
        self, start: Start, context: Context, previous: list[asyncio.Task[None]]
    ) -> None:
        """Do one run, as a task of its own. Every error ends here and is reported."""
        if previous:
            # With `mode: restart` the old run is told to stop, but it can still be
            # busy. Wait for that, or it could undo what the new run does.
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
        except* Exception as group:  # noqa: BLE001
            self._report(group, start.log)

    def _report(self, problem: Exception, log: RunLog) -> None:
        """Log what went wrong, and keep it for the panel.

        Paths side by side often fail for the same reason. That is logged only once.
        """
        seen = set()
        for err in _flatten(problem):
            # Such as a lamp that does not answer: the text says enough. Anything else
            # is a mistake in our code or in an integration, and needs the details.
            if isinstance(err, HomeAssistantError):
                if str(err) not in seen:
                    LOGGER.error("Flow '%s' stopped: %s", self.flow.alias, err)
            else:
                LOGGER.error(
                    "Unexpected error in flow '%s'", self.flow.alias, exc_info=err
                )
            seen.add(str(err))
            log.finish(Outcome.ERROR, err)

    def follow(self, node: Node, port: str, log: RunLog) -> list[str]:
        """Return the nodes that come next, and note that this way was taken.

        `port` is the key of the connection, such as `next` or `else`.
        """
        targets = node.links.get(port, [])
        for target in targets:
            log.link(node.id, port, target)
        # Only names. Settings and values can hold a password.
        LOGGER.debug(
            "Flow '%s' run %s: '%s' is done, by '%s' to %s",
            self.flow.alias,
            log.short_id,
            node.id,
            port,
            targets,
        )
        return targets

    async def async_execute(
        self, node: Node, path: Path, context: Context, step: Step
    ) -> str:
        """Run one node. Returns the key of the connection to follow. Called by run.py."""
        if port := self._skipped(node, step):
            return port
        return await self._nodes[node.id].async_run(path, context, step)

    @staticmethod
    def _skipped(node: Node, step: Step) -> str | None:
        """Return the connection to follow past a node that is disabled.

        Returns None when the node is enabled, because then it has to run.
        """
        if node.enabled:
            return None
        step.finish(Outcome.SKIPPED)
        return node.kind.skip


def _flatten(err: BaseException) -> list[Exception]:
    """Return the separate errors of a group.

    asyncio puts the errors of paths side by side in groups, with sometimes groups
    inside.
    """
    if isinstance(err, BaseExceptionGroup):
        return [item for part in err.exceptions for item in _flatten(part)]
    return [err] if isinstance(err, Exception) else []
