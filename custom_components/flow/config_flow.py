"""Add the flow engine from the user interface."""

from typing import Any, override

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class FlowEngineConfigFlow(ConfigFlow, domain=DOMAIN):
    """There is nothing to fill in, the flows are in flows.yaml.

    Home Assistant finds this class when somebody adds the integration.
    """

    VERSION = 1

    @override
    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Ask for a confirmation.

        Called twice: first without input to get the form, and again when somebody
        confirms. Home Assistant then calls async_setup_entry in __init__.py.
        """
        if user_input is None:
            return self.async_show_form(step_id="user")
        return self.async_create_entry(title="Flow engine", data={})
