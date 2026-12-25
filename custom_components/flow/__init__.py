"""Flow engine: automations as nodes and connections."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import (
    SERVICE_RELOAD,
    SERVICE_TOGGLE,
    SERVICE_TURN_OFF,
    SERVICE_TURN_ON,
)
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.service import async_register_admin_service
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.typing import ConfigType
import probatio

from . import websocket_api
from .const import ATTR_NODE, DATA_MANAGER, DOMAIN, STABLE_AFTER
from .entity import FlowEntity
from .manager import FlowManager
from .panel import async_hide_panel, async_show_panel

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
SERVICE_TRIGGER = "trigger"


async def _async_trigger(entity: FlowEntity, call: ServiceCall) -> None:
    """Start a flow by hand."""
    await entity.async_trigger(call.data.get(ATTR_NODE), call.context)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the actions."""
    manager = hass.data[DATA_MANAGER] = FlowManager(hass)
    websocket_api.async_register(hass)
    component = manager.component
    component.register_shutdown()
    # Here and not with the entry, so automations that use them stay valid.
    component.async_register_entity_service(SERVICE_TURN_ON, None, "async_turn_on")
    component.async_register_entity_service(SERVICE_TURN_OFF, None, "async_turn_off")
    component.async_register_entity_service(SERVICE_TOGGLE, None, "async_toggle")
    component.async_register_entity_service(
        SERVICE_TRIGGER, {probatio.Optional(ATTR_NODE): cv.string}, _async_trigger
    )

    async def async_reload(call: ServiceCall) -> None:
        """Read flows.yaml again."""
        if hass.config_entries.async_loaded_entries(DOMAIN):
            await manager.async_load()

    async_register_admin_service(hass, DOMAIN, SERVICE_RELOAD, async_reload)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Load the flows."""
    manager = hass.data[DATA_MANAGER]
    await async_show_panel(hass)
    # It runs already, so this is not a start that can fail.
    if hass.is_running:
        await manager.async_load_safely()
        return True

    allowed = await manager.async_is_start_allowed()
    if allowed:
        await manager.async_load_safely()

    async def async_started(hass: HomeAssistant) -> None:
        """Try again what failed because other integrations were not ready."""
        entry.async_on_unload(
            async_call_later(hass, STABLE_AFTER, manager.async_start_was_stable)
        )
        if allowed and manager.has_problems:
            await manager.async_load_safely()

    entry.async_on_unload(async_at_started(hass, async_started))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Stop the flows."""
    async_hide_panel(hass)
    await hass.data[DATA_MANAGER].async_unload()
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Forget the entities. flows.yaml itself stays."""
    registry = er.async_get(hass)
    for item in list(registry.entities.values()):
        if (item.domain, item.platform) == (DOMAIN, DOMAIN):
            registry.async_remove(item.entity_id)
