"""Flow engine: automations as nodes and connections.

This is where Home Assistant comes in. It finds these functions by their name:

- async_setup: only once, before the next one, until Home Assistant itself starts again
- async_setup_entry: after that, and when somebody adds, enables or reloads the integration
- async_unload_entry: when somebody disables, reloads or removes the integration
- async_remove_entry: after that, only when somebody removes the integration

The "entry" is the integration as people see it under Settings > Devices & services. The
work itself is done by the FlowManager.
"""

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import (
    SERVICE_RELOAD,
    SERVICE_TOGGLE,
    SERVICE_TURN_OFF,
    SERVICE_TURN_ON,
)
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv, entity_registry as er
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

# Home Assistant uses this to tell people that `flow:` does not go in configuration.yaml.
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
SERVICE_TRIGGER = "trigger"


async def _async_trigger(entity: FlowEntity, call: ServiceCall) -> None:
    """Start a flow by hand.

    Called for every flow that the action `flow.trigger` is used on.
    """
    await entity.async_trigger(call.data.get(ATTR_NODE), call.context)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up what stays until Home Assistant stops. No flows are loaded yet.

    Called by Home Assistant during its start, or when somebody adds the integration.
    Only once, so also not again after a reload of the integration.
    """
    # Everything else, also in other files, gets to the flows through this one.
    manager = hass.data[DATA_MANAGER] = FlowManager(hass)
    # What the panel uses to ask and change things.
    websocket_api.async_register(hass)
    component = manager.component
    # Home Assistant asks this of who does not use the setup of the component itself. It
    # tidies up when Home Assistant stops.
    component.register_shutdown()
    # The actions, such as `flow.turn_on`. The last name is the method in entity.py. They are
    # here and not with the entry, so automations that use them stay valid during a reload.
    component.async_register_entity_service(SERVICE_TURN_ON, None, "async_turn_on")
    component.async_register_entity_service(SERVICE_TURN_OFF, None, "async_turn_off")
    component.async_register_entity_service(SERVICE_TOGGLE, None, "async_toggle")
    component.async_register_entity_service(
        SERVICE_TRIGGER, {probatio.Optional(ATTR_NODE): cv.string}, _async_trigger
    )

    async def async_reload(call: ServiceCall) -> None:
        """Read flows.yaml again.

        Called for the action `flow.reload`, also from the page where people reload YAML.
        """
        # Without an entry somebody has disabled the integration, so nothing may run.
        if hass.config_entries.async_loaded_entries(DOMAIN):
            await manager.async_load()

    async_register_admin_service(hass, DOMAIN, SERVICE_RELOAD, async_reload)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Show the panel and load the flows.

    Called by Home Assistant during its start, and when somebody adds, enables or reloads
    the integration. A problem with the flows never makes this fail, because then the
    panel and the reload action would not work either.
    """
    manager = hass.data[DATA_MANAGER]
    await async_show_panel(hass)
    # Somebody added, enabled or reloaded it. What is below is only for a start.
    if hass.is_running:
        await manager.async_load_safely()
        return True

    # No, when Home Assistant did not survive the last starts. A flow can be the reason.
    allowed = await manager.async_is_start_allowed()
    if allowed:
        await manager.async_load_safely()

    async def async_started(hass: HomeAssistant) -> None:
        """Finish the start.

        Called by Home Assistant when everything else has started too.
        """
        # Only when it keeps running for a while, this start counts as a good one.
        entry.async_on_unload(
            async_call_later(hass, STABLE_AFTER, manager.async_start_was_stable)
        )
        # Perhaps a flow only failed because another integration was not ready.
        if allowed and manager.has_problems:
            await manager.async_load_safely()

    # Everything in async_on_unload is cancelled when the entry stops before that.
    entry.async_on_unload(async_at_started(hass, async_started))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Stop the flows and hide the panel.

    Called by Home Assistant when somebody disables, reloads or removes the integration.
    Not when Home Assistant stops: then it cancels the runs itself, see engine.py.
    """
    async_hide_panel(hass)
    await hass.data[DATA_MANAGER].async_unload()
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Forget the entities. flows.yaml itself stays.

    Called by Home Assistant when somebody removes the integration, after the unload.
    """
    registry = er.async_get(hass)
    for item in list(registry.entities.values()):
        if (item.domain, item.platform) == (DOMAIN, DOMAIN):
            registry.async_remove(item.entity_id)
