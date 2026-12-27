"""One run of a flow.

A run holds one or more paths. A path is a task that walks from node to node; a
connection to several nodes splits it. A ``wait_for_all`` node merges paths: it
holds them until no other path of the same run can still arrive there.
"""

import asyncio
from dataclasses import dataclass, field
from typing import TYPE_CHECKING

from homeassistant.core import Context, callback
from homeassistant.helpers.script import script_stack_cv
from homeassistant.helpers.trace import trace_clear

from .const import CONF_NEXT, LIMIT_PATHS
from .errors import FlowError, StopRun
from .path import Path
from .run_log import Outcome, RunLog, Step

if TYPE_CHECKING:
    from .engine import FlowEngine


@dataclass(slots=True)
class Start:
    """What is left for a run, after the engine handled the first nodes."""

    # For the panel. The nodes that the engine handled are in it already.
    log: RunLog
    # One for every node where the run has to start. Empty if there is nothing to run.
    paths: list[Path] = field(default_factory=list)
    # How many nodes that were. They count for `max_steps`.
    steps: int = 0


class FlowRun:
    """One run of a flow, from its start until the last path has ended."""

    def __init__(self, engine: FlowEngine, context: Context, start: Start) -> None:
        """Initialize the run."""
        self._engine = engine
        self._flow = engine.flow
        self._context = context
        self._log = start.log
        self._start = start
        # The tasks of all paths. When one fails, the group stops the others.
        self._group: asyncio.TaskGroup
        # For every path that is moving, the node where it is now. By this a
        # `wait_for_all` node knows if something can still arrive.
        self._at: dict[int, str] = {}
        # For every `wait_for_all` node that was reached, the paths that arrived so far,
        # joined to one.
        self._waiting: dict[str, Path] = {}
        # The step of such a node in the log, which stays open while it waits.
        self._waiting_steps: dict[str, Step] = {}
        self._steps = start.steps

    async def async_run(self) -> None:
        """Run until every path has ended. Called by the engine."""
        try:
            async with asyncio.TaskGroup() as self._group:
                for path in self._start.paths:
                    self._start_path(path)
        # A `stop` node. That is not an error.
        except* StopRun:
            self._log.finish(Outcome.STOPPED)
        finally:
            # The run can stop while these nodes still wait for other paths. Close them,
            # or the panel shows them as waiting forever.
            for step in self._waiting_steps.values():
                step.finish(Outcome.CANCELLED)

    @callback
    def _start_path(self, path: Path) -> None:
        """Start a task that follows one path."""
        if len(self._at) >= LIMIT_PATHS:
            raise too_many_paths(path.node)
        # Note this before the task begins. Otherwise a `wait_for_all` node could think
        # that no path is left, and go on without this one.
        self._at[id(path)] = path.node
        self._group.create_task(
            self._async_walk(path), name=f"flow {self._flow.id} {path.node}"
        )

    async def _async_walk(self, path: Path) -> None:
        """Go from node to node until the path ends. Every path is a task of its own."""
        # Here Home Assistant keeps which scripts called each other, to refuse a script
        # that calls itself. Paths side by side would share that list, and be refused
        # for what another path does.
        script_stack_cv.set([])
        key = id(path)
        while True:
            node = self._flow.nodes[path.node]
            if node.kind.merges and node.enabled:
                self._wait(path)
                break

            self._steps += 1
            if self._steps > self._flow.max_steps:
                raise FlowError("too_many_steps", count=self._flow.max_steps)
            with self._log.step_for(node.id) as step:
                # The trace holds the details of what runs, such as a value that was
                # compared. Start empty, or this node also shows the details of the one
                # before.
                trace_clear()
                port = await self._engine.async_execute(node, path, self._context, step)
                targets = self._engine.follow(node, port, self._log)
            # Let the rest of Home Assistant do something between two nodes. A longer
            # pause now and then, so that a loop without a delay cannot keep the
            # processor busy.
            await asyncio.sleep(0.05 if self._steps % 50 == 0 else 0)

            if not targets:
                break
            # This path goes on to the first node itself. Every other node gets a new
            # path.
            for target in targets[1:]:
                self._start_path(path.fork(target))
            path.node = self._at[key] = targets[0]
            # A `wait_for_all` node was perhaps waiting for this path. Now that it
            # moved, it may no longer be able to get there.
            self._release_waiting()

        del self._at[key]
        self._release_waiting()

    @callback
    def _wait(self, path: Path) -> None:
        """Keep the variables of a path that arrived at a `wait_for_all` node."""
        if waiting := self._waiting.get(path.node):
            waiting.merge(path)
        else:
            self._waiting[path.node] = path.fork(path.node)
            self._waiting_steps[path.node] = self._log.step(path.node)

    @callback
    def _release_waiting(self) -> None:
        """Let `wait_for_all` nodes go on when no other path can still arrive.

        Called every time that a path moves or ends, because only that can change it.
        """
        reachable = self._flow.reachable
        for node_id in list(self._waiting):
            others = self._at.values()
            # A path that is moving is here, or can still come here.
            if any(node_id == at or node_id in reachable[at] for at in others):
                continue
            # Another node that waits has to go on first, because its path can still
            # come here.
            if any(
                node_id in reachable[at] and node_id not in self._blocks(at)
                for at in self._waiting
                if at != node_id
            ):
                continue
            self._release(node_id)

    def _blocks(self, node_id: str) -> set[str]:
        """Return the waiting nodes that do not have to wait for this one.

        Two `wait_for_all` nodes in one loop can lead to each other, and would both wait
        forever. So the one that was reached first may go on first.
        """
        waiting = list(self._waiting)
        return {
            other
            for other in waiting[: waiting.index(node_id)]
            if node_id in self._flow.reachable[other]
        }

    @callback
    def _release(self, node_id: str) -> None:
        """Go on after a `wait_for_all` node, with everything that the paths brought."""
        path = self._waiting.pop(node_id)
        self._waiting_steps.pop(node_id).finish(Outcome.DONE)
        node = self._flow.nodes[node_id]
        for target in self._engine.follow(node, CONF_NEXT, self._log):
            self._start_path(path.fork(target))


def too_many_paths(node_id: str) -> FlowError:
    """Return the error for a run with too many paths at once, see LIMIT_PATHS."""
    return FlowError("too_many_paths", count=LIMIT_PATHS, node=node_id)
