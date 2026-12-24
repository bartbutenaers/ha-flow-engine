"""Add the flow engine from the user interface."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class FlowEngineConfigFlow(ConfigFlow, domain=DOMAIN):
    """There is nothing to fill in, the flows are in flows.yaml."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for a confirmation."""
        if user_input is None:
            return self.async_show_form(step_id="user")
        return self.async_create_entry(title="Flow engine", data={})
