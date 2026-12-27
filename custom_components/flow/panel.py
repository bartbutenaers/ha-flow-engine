"""The Flows item in the sidebar."""

import hashlib
from pathlib import Path

from homeassistant.core import HomeAssistant
from homeassistant.util.hass_dict import HassKey

from .const import DOMAIN, LOGGER, PANEL_URL

_SCRIPT = Path(__file__).parent / "frontend" / "flow-panel.js"
_SCRIPT_URL = f"/{DOMAIN}_static/flow-panel.js"
# An address can be registered only once, also after a reload.
_DATA_SERVED: HassKey[bool] = HassKey(f"{DOMAIN}_panel_served")


async def async_show_panel(hass: HomeAssistant) -> None:
    """Add the panel. Flows run without it, so a problem here is only logged."""
    if "frontend" not in hass.config.components:
        return
    # Only here, because flows also work without a frontend.
    from homeassistant.components import panel_custom  # noqa: PLC0415
    from homeassistant.components.http import StaticPathConfig  # noqa: PLC0415

    try:
        script = await hass.async_add_executor_job(_SCRIPT.read_bytes)
        # The address changes with the content, so browsers never use an old one.
        version = hashlib.sha256(script).hexdigest()[:12]
        if not hass.data.get(_DATA_SERVED):
            await hass.http.async_register_static_paths(
                [StaticPathConfig(_SCRIPT_URL, str(_SCRIPT), True)]
            )
            hass.data[_DATA_SERVED] = True
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path=PANEL_URL,
            webcomponent_name="flow-panel",
            sidebar_title="Flows",
            sidebar_icon="mdi:sitemap",
            module_url=f"{_SCRIPT_URL}?{version}",
            require_admin=True,
        )
        LOGGER.debug("The Flows panel is in the sidebar, version %s", version)
    except Exception:  # noqa: BLE001
        LOGGER.exception("The Flows panel cannot be shown, flows do run")


def async_hide_panel(hass: HomeAssistant) -> None:
    """Remove the panel."""
    if "frontend" not in hass.config.components:
        return
    from homeassistant.components import frontend  # noqa: PLC0415

    frontend.async_remove_panel(hass, PANEL_URL, warn_if_unknown=False)
