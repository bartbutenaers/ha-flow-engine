"""Waits for some time, for a trigger, or until a template is true.

With a timeout, `else` can lead to what has to happen when it takes too long.
"""

from collections.abc import Mapping
from typing import Any, override

from homeassistant.core import HomeAssistant

from custom_components.flow.const import CONF_ELSE, CONF_NEXT, CONF_ON_ERROR
from custom_components.flow.errors import FlowConfigError
from custom_components.flow.path import Path
from custom_components.flow.run_log import Outcome, Step

from .action import ActionNode

_DELAY = "delay"


class WaitNode(ActionNode):
    """The steps of Home Assistant that wait."""

    name = "wait"
    keys = (_DELAY, "wait_for_trigger", "wait_template")
    links = (CONF_NEXT, CONF_ELSE, CONF_ON_ERROR)

    @classmethod
    @override
    def matches(cls, config: Mapping[str, Any]) -> bool:
        """Return if this waits. Not as an action, which takes everything."""
        return any(key in config for key in cls.keys)

    @classmethod
    @override
    def links_of(cls, config: Mapping[str, Any]) -> tuple[str, ...]:
        """Return the connections. A delay is never too late."""
        return ActionNode.links if _DELAY in config else cls.links

    @classmethod
    @override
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
                raise FlowConfigError("else_needs_timeout", node=node_id)
            # Otherwise Home Assistant stops the whole script on a timeout, and the flow
            # would never get to `else`.
            config["continue_on_timeout"] = True
        return await super().async_validate(hass, node_id, config, links)

    @override
    def finished(self, path: Path, step: Step) -> str:
        """Return `else` when it took too long, if that is connected."""
        if self.node.links.get(CONF_ELSE) and not path.variables["wait"]["completed"]:
            step.finish(Outcome.NO)
            return CONF_ELSE
        return super().finished(path, step)
