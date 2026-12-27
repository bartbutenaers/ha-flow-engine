"""A condition, with a side for yes and a side for no."""

from collections.abc import Mapping
from typing import Any, override

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConditionError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.condition import (
    ConditionChecker,
    async_from_config,
    async_validate_condition_config,
)

from custom_components.flow.const import CONF_ELSE, CONF_THEN, LOGGER
from custom_components.flow.path import Path
from custom_components.flow.run_log import Outcome, Step

from .base import NodeKind


class ConditionNode(NodeKind):
    """Any condition of Home Assistant."""

    name = "condition"
    keys = ("condition", "and", "or", "not")
    links = (CONF_THEN, CONF_ELSE)
    skip = CONF_THEN
    lead_in = True

    _checker: ConditionChecker | None = None

    @classmethod
    @override
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Have Home Assistant validate the condition."""
        return await async_validate_condition_config(hass, cv.CONDITION_SCHEMA(config))

    @override
    async def async_setup(self, hass: HomeAssistant) -> None:
        """Prepare the condition."""
        self._checker = await async_from_config(hass, self.node.config)

    @override
    async def async_unload(self) -> None:
        """Clean up the condition. Home Assistant logs an error when nobody does that."""
        if self._checker:
            self._checker.async_unload()

    @override
    def run(self, path: Path, step: Step) -> str:
        """Check the condition. Returns `then` for yes and `else` for no."""
        assert self._checker
        error = None
        try:
            result = self._checker.async_check(variables=path.variables)
        except ConditionError as err:
            # It cannot be checked, such as for a sensor that does not exist. An `if` in
            # Home Assistant takes that as no, so we do too.
            LOGGER.warning(
                "Flow '%s': condition '%s' counts as not met: %s",
                self.flow.alias,
                self.node.id,
                err,
            )
            result = False
            error = err
        step.add_trace()
        step.finish(Outcome.NO if result is False else Outcome.YES, error)
        # None means that it is disabled deeper down, which counts as met.
        return CONF_ELSE if result is False else CONF_THEN
