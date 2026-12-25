"""A trigger, where a flow starts."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.const import CONF_ID
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.trigger import async_validate_trigger_config

from ..errors import FlowConfigError
from .base import NodeKind


class TriggerNode(NodeKind):
    """Any trigger of Home Assistant."""

    name = "trigger"
    keys = ("trigger", "platform")
    starts = True
    lead_in = True

    @classmethod
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Have Home Assistant validate the trigger."""
        # Without an id of its own, `condition: trigger` can use the node id.
        config.setdefault(CONF_ID, node_id)
        triggers = await async_validate_trigger_config(hass, cv.TRIGGER_SCHEMA(config))
        # The panel and the runs show which node started, so each needs its own.
        if len(triggers) != 1:
            raise FlowConfigError(f"Node '{node_id}' must hold exactly one trigger")
        return triggers[0]
