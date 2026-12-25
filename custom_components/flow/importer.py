"""Add classic automations to flows.yaml as flows.

The automation itself is never touched. Because both would do the same thing twice, a
flow that is added here starts switched off.
"""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant, callback

from .config import FlowConfig, async_parse_flow
from .const import CONF_INITIAL_STATE, LOGGER
from .convert import ConvertError, convert_automation

if TYPE_CHECKING:
    from homeassistant.components.automation.entity import BaseAutomationEntity


@callback
def _automations(hass: HomeAssistant) -> list[BaseAutomationEntity]:
    """Return the automations that Home Assistant has loaded."""
    if "automation" not in hass.config.components:
        return []
    # Not everybody uses automations, so do not load them for nothing.
    from homeassistant.components.automation.const import DATA_COMPONENT

    return list(hass.data[DATA_COMPONENT].entities)


@callback
def async_list_automations(hass: HomeAssistant) -> list[dict[str, Any]]:
    """Return all automations, with the reason if one cannot be converted."""
    result = []
    for entity in _automations(hass):
        reason = None
        try:
            _convert(entity)
        except ConvertError as err:
            reason = str(err)
        except Exception as err:
            LOGGER.exception("Unexpected error while converting %s", entity.entity_id)
            reason = str(err) or type(err).__name__
        name = entity.name if isinstance(entity.name, str) else entity.entity_id
        result.append({"entity_id": entity.entity_id, "name": name, "problem": reason})
    return sorted(result, key=lambda item: item["name"].casefold())


def _convert(entity: BaseAutomationEntity) -> dict[str, Any]:
    """Return an automation as a flow."""
    raw = getattr(entity, "raw_config", None)
    if not entity.available or not raw:
        raise ConvertError("Home Assistant could not load this automation")
    flow = convert_automation(raw)
    if flow.get(CONF_INITIAL_STATE):
        # It would be switched on by itself after a restart, next to the original.
        del flow[CONF_INITIAL_STATE]
    return flow


async def async_convert(
    hass: HomeAssistant, entity_id: str
) -> tuple[dict[str, Any], FlowConfig]:
    """Return an automation as a flow, as written and validated."""
    for entity in _automations(hass):
        if entity.entity_id == entity_id:
            raw = _convert(entity)
            return raw, await async_parse_flow(hass, raw)
    raise ConvertError(f"There is no automation {entity_id}")
