"""One run of a flow.

A run holds one or more paths. A path is a task that walks from node to node; a
connection to several nodes splits it. A ``wait_for_all`` node merges paths: it
holds them until no other path of the same run can still arrive there.
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
from typing import TYPE_CHECKING

from homeassistant.core import Context, callback
from homeassistant.helpers.script import script_stack_cv
from homeassistant.helpers.trace import trace_clear

from .const import CONF_NEXT, LIMIT_PATHS, LOGGER
from .errors import FlowError, StopRun
from .path import Path
from .run_log import Outcome, RunLog, Step

if TYPE_CHECKING:
    from .engine import FlowEngine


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
        except* StopRun:
            self._log.finish(Outcome.STOPPED)
        finally:
            # Otherwise the panel shows them as waiting forever.
            for step in self._waiting_steps.values():
                step.finish(Outcome.CANCELLED)

    @callback
    def _start_path(self, path: Path) -> None:
        """Let a path go its way."""
        if len(self._at) >= LIMIT_PATHS:
            raise too_many_paths(path.node)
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
            if node.kind.merges and node.enabled:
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


def too_many_paths(node_id: str) -> FlowError:
    """Return the error for a flow that keeps splitting."""
    return FlowError(
        f"stopped, more than {LIMIT_PATHS} paths run at the same time. Is there a"
        f" loop that keeps splitting? It was at node '{node_id}'"
    )
