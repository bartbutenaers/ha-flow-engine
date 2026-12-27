"""A trigger, where a flow starts."""

from collections.abc import Mapping
from typing import Any, override

from homeassistant.const import CONF_ID
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.trigger import async_validate_trigger_config

from custom_components.flow.errors import FlowConfigError

from .base import NodeKind


class TriggerNode(NodeKind):
    """Any trigger of Home Assistant."""

    name = "trigger"
    keys = ("trigger", "platform")
    starts = True
    lead_in = True

    @classmethod
    @override
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Have Home Assistant validate the trigger."""
        # People can look at `trigger.id` to see which trigger fired. Without an id of
        # its own, that is the name of the node.
        config.setdefault(CONF_ID, node_id)
        triggers = await async_validate_trigger_config(hass, cv.TRIGGER_SCHEMA(config))
        # One trigger can hold a list of others. Refuse that, because the panel could
        # not show which one started the flow.
        if len(triggers) != 1:
            raise FlowConfigError("one_trigger", node=node_id)
        return triggers[0]
