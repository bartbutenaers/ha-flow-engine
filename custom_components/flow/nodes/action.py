"""An action, and everything else that Home Assistant can do in one step."""

from collections.abc import Mapping
from typing import Any, ClassVar, override

from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.script import Script, async_validate_actions_config
from homeassistant.helpers.trace import script_execution_get
import probatio

from custom_components.flow.const import (
    CONF_NEXT,
    CONF_ON_ERROR,
    DOMAIN,
    LOGGER,
    MODE_PARALLEL,
)
from custom_components.flow.errors import FlowConfigError, StopRun
from custom_components.flow.path import Path
from custom_components.flow.run_log import Outcome, Step

from .base import NodeKind

# These steps hold other steps inside. In a flow, those are nodes with connections.
_TREES = ("if", "choose", "parallel", "sequence")


class ActionNode(NodeKind):
    """An action, run as a script of Home Assistant with only this one step.

    So everything works as in an automation, without code of our own.
    """

    name = "action"
    links: ClassVar[tuple[str, ...]] = (CONF_NEXT, CONF_ON_ERROR)

    script: Script | None = None

    @classmethod
    @override
    def matches(cls, config: Mapping[str, Any]) -> bool:
        """Accept everything, because the other types had their chance already."""
        return True

    @classmethod
    @override
    def check(cls, node_id: str, config: Mapping[str, Any]) -> None:
        """Refuse steps with other steps inside."""
        for key in _TREES:
            if key in config:
                raise FlowConfigError("tree_not_supported", node=node_id, key=key)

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
        return await async_validate_actions_config(hass, cv.SCRIPT_SCHEMA([config]))

    @override
    async def async_setup(self, hass: HomeAssistant) -> None:
        """Prepare the script."""
        self.script = Script(
            hass,
            self.node.config,
            f"{self.flow.alias}: {self.node.id}",
            DOMAIN,
            logger=LOGGER,
            # Errors are reported once, by the run.
            log_exceptions=False,
            script_mode=MODE_PARALLEL,
            # Several paths and runs can be at this node at once. A script refuses when
            # there are too many, so allow as many as a flow can ever have.
            max_runs=self.flow.max_steps * self.flow.max_runs,
            running_description="flow node",
        )

    @override
    async def async_unload(self) -> None:
        """Stop the script."""
        if self.script:
            await self.script.async_unload()

    @override
    async def async_run(self, path: Path, context: Context, step: Step) -> str:
        """Run the script."""
        assert self.script
        try:
            result = await self.script.async_run(path.variables, context)
        except (HomeAssistantError, probatio.Invalid) as err:
            return self.failed(step, err)
        except Exception as err:
            # The flow says what to do when this fails, whatever the reason.
            if self.node.links.get(CONF_ON_ERROR):
                return self.failed(step, err)
            raise
        step.add_trace()
        # The script stopped halfway, such as a wait that took too long with
        # `continue_on_timeout: false`. That ends an automation, so it also ends the
        # run.
        if result is None or script_execution_get() == "aborted":
            step.finish(Outcome.STOPPED)
            raise StopRun
        # The script can have set variables, such as the response of an action. Later
        # nodes can use those.
        path.write(dict(result.variables))
        return self.finished(path, step)

    def finished(self, path: Path, step: Step) -> str:
        """Return the connection to follow after the script. A wait has its own version."""
        step.finish(Outcome.DONE)
        return CONF_NEXT
