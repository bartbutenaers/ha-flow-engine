"""The end of the whole run, other paths included."""

from __future__ import annotations

from ..const import CONF_STOP, LOGGER
from ..errors import FlowError, StopRun
from ..path import Path
from ..run_log import Outcome, Step
from .base import NodeKind


class StopNode(NodeKind):
    """The `stop` step of Home Assistant."""

    name = "stop"
    keys = (CONF_STOP,)
    settings = ("error",)
    links = ()

    def run(self, path: Path, step: Step) -> str:
        """Stop the run."""
        reason = self.node.config.get(CONF_STOP) or "no reason given"
        if self.node.config.get("error"):
            step.finish(Outcome.ERROR, str(reason))
            raise FlowError(f"{reason} (node '{self.node.id}')")
        LOGGER.debug("Flow '%s' stopped: %s", self.flow.alias, reason)
        step.finish(Outcome.STOPPED)
        raise StopRun
