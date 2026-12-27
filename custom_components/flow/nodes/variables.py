"""Sets variables, which all later nodes on the same path can use."""

from collections.abc import Mapping
from typing import Any, override

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import TemplateError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.script import async_validate_actions_config

from custom_components.flow.const import CONF_NEXT, CONF_ON_ERROR, CONF_VARIABLES
from custom_components.flow.path import Path
from custom_components.flow.run_log import Outcome, Step, plain

from .base import NodeKind


class VariablesNode(NodeKind):
    """The `variables` step of Home Assistant."""

    name = "variables"
    keys = (CONF_VARIABLES,)
    links = (CONF_NEXT, CONF_ON_ERROR)
    # So the engine can do it before there is a run. That is why this sets the variables
    # itself: an action uses a script, and that needs a run.
    lead_in = True

    @classmethod
    @override
    def matches(cls, config: Mapping[str, Any]) -> bool:
        """Return if this sets variables. An action can also have them."""
        return super().matches(config) and "action" not in config

    @classmethod
    @override
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Have Home Assistant validate the step."""
        steps = await async_validate_actions_config(hass, cv.SCRIPT_SCHEMA([config]))
        return steps[0]

    @override
    def run(self, path: Path, step: Step) -> str:
        """Set the variables."""
        try:
            values = self.node.config[CONF_VARIABLES].async_simple_render(
                path.variables
            )
        except TemplateError as err:
            return self.failed(step, err)
        path.write(values)
        step.details[CONF_VARIABLES] = {"result": plain(values)}
        step.finish(Outcome.DONE)
        return CONF_NEXT
