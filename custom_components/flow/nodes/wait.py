"""A delay, or a wait for something, with a side for when that takes too long."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.core import HomeAssistant

from ..const import CONF_ELSE, CONF_NEXT, CONF_ON_ERROR
from ..errors import FlowConfigError
from ..path import Path
from ..run_log import Outcome, Step
from .action import ActionNode

_DELAY = "delay"


class WaitNode(ActionNode):
    """The steps of Home Assistant that wait."""

    name = "wait"
    keys = (_DELAY, "wait_for_trigger", "wait_template")
    links = (CONF_NEXT, CONF_ELSE, CONF_ON_ERROR)

    @classmethod
    def matches(cls, config: Mapping[str, Any]) -> bool:
        """Return if this waits. Not as an action, which takes everything."""
        return any(key in config for key in cls.keys)

    @classmethod
    def links_of(cls, config: Mapping[str, Any]) -> tuple[str, ...]:
        """Return the connections. A delay is never too late."""
        return ActionNode.links if _DELAY in config else cls.links

    @classmethod
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Validate the step, and what happens when it takes too long."""
        if CONF_ELSE in links:
            if "timeout" not in config:
                raise FlowConfigError(f"Node '{node_id}': 'else' needs a 'timeout'")
            # The connection says what happens then.
            config["continue_on_timeout"] = True
        return await super().async_validate(hass, node_id, config, links)

    def finished(self, path: Path, step: Step) -> str:
        """Return where to go: it came, or it took too long."""
        if self.node.links.get(CONF_ELSE) and not path.variables["wait"]["completed"]:
            step.finish(Outcome.NO)
            return CONF_ELSE
        return super().finished(path, step)
