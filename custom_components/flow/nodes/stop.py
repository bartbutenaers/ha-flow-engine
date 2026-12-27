"""Ends the whole run, also the paths that are busy somewhere else."""

from typing import override

from homeassistant.exceptions import HomeAssistantError

from custom_components.flow.const import CONF_STOP, LOGGER
from custom_components.flow.errors import FlowError, StopRun
from custom_components.flow.path import Path
from custom_components.flow.run_log import Outcome, Step

from .base import NodeKind


class StopNode(NodeKind):
    """The `stop` step of Home Assistant."""

    name = "stop"
    keys = (CONF_STOP,)
    settings = ("error",)
    links = ()

    @override
    def run(self, path: Path, step: Step) -> str:
        """Stop the run, as an error if somebody asked for that."""
        reason = self.node.config.get(CONF_STOP) or "no reason given"
        if self.node.config.get("error"):
            step.finish(Outcome.ERROR, HomeAssistantError(str(reason)))
            raise FlowError("stopped_with_error", reason=reason, node=self.node.id)
        LOGGER.debug("Flow '%s' stopped: %s", self.flow.alias, reason)
        step.finish(Outcome.STOPPED)
        raise StopRun
