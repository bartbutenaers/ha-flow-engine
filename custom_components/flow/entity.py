"""The entity that stands for a flow.

The manager makes one for every flow and hands it to Home Assistant, which calls the
methods without an underscore. From a trigger to a run it goes like this:

_async_triggered (by Home Assistant) > _start > the engine > _engine_changed
"""

from collections import deque
from datetime import datetime
import logging
from typing import Any, override

from homeassistant.const import ATTR_ENTITY_ID, ATTR_NAME, CONF_ID, STATE_ON
from homeassistant.core import CALLBACK_TYPE, Context, CoreState, HassJob, callback
from homeassistant.exceptions import ServiceValidationError, TemplateError
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.entity import ToggleEntity
from homeassistant.helpers.restore_state import RestoreEntity
from homeassistant.helpers.trigger import async_initialize_triggers
from homeassistant.util import dt as dt_util

from .config import FlowConfig
from .const import (
    ATTR_CURRENT,
    ATTR_LAST_TRIGGERED,
    ATTR_MODE,
    ATTR_NODE,
    ATTR_SOURCE,
    DOMAIN,
    EVENT_FLOW_TRIGGERED,
    LOGGER,
    RUNAWAY_SECONDS,
    RUNAWAY_STARTS,
    SIGNAL_RUNS,
)
from .engine import FlowEngine
from .run_log import RunLog


class FlowEntity(ToggleEntity, RestoreEntity):
    """A flow, as people see it in Home Assistant: something to switch on and off."""

    _attr_should_poll = False
    _attr_icon = "mdi:sitemap"
    # Home Assistant saves every change of an attribute in its database. These change
    # with every run, which would fill it.
    _unrecorded_attributes = frozenset({ATTR_LAST_TRIGGERED, ATTR_MODE, ATTR_CURRENT})

    def __init__(self, flow: FlowConfig, start_off: bool = False) -> None:
        """Initialize the entity."""
        self.flow = flow
        # For a flow that must not start by itself, such as one made from an automation
        # that is still in use.
        self._start_off = start_off
        self._attr_name = flow.alias
        self._attr_unique_id = flow.id
        self._attr_is_on = False
        # Does the runs. Only there while Home Assistant has this entity.
        self._engine: FlowEngine | None = None
        # Stops listening to the triggers. None when it does not listen.
        self._detach: CALLBACK_TYPE | None = None
        # Goes up every time that listening starts or stops. Starting takes a moment,
        # and by this it sees that somebody switched the flow off meanwhile.
        self._attach_count = 0
        self._last_triggered: datetime | None = None
        # The times of the last starts, to notice a flow that keeps starting.
        self._starts: deque[float] = deque(maxlen=RUNAWAY_STARTS)
        # True when it was switched off for that. Nothing starts until somebody switches
        # it on.
        self._runaway = False

    @property
    def run_logs(self) -> list[RunLog]:
        """Return the last runs, newest first."""
        return self._engine.logs if self._engine else []

    @property
    @override
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return the attributes. Asked every time that the state is written."""
        return {
            CONF_ID: self.flow.id,
            ATTR_LAST_TRIGGERED: self._last_triggered,
            ATTR_MODE: self.flow.mode,
            ATTR_CURRENT: self._engine.runs if self._engine else 0,
        }

    @override
    async def async_added_to_hass(self) -> None:
        """Prepare the flow and go back to being on or off.

        Called by Home Assistant when the manager has added the entity: at a start, and
        after a change in the flow.
        """
        await super().async_added_to_hass()
        self._engine = FlowEngine(self.hass, self.flow, self._engine_changed)
        try:
            await self._engine.async_setup()
        except Exception:  # noqa: BLE001
            # Only this flow is out, shown as unavailable.
            LOGGER.exception("Flow '%s' cannot be prepared", self.flow.alias)
            self._attr_available = False
            return

        # A flow is on or off as it was before, and a new one is on.
        enable = True
        if state := await self.async_get_last_state():
            enable = state.state == STATE_ON
            if last := state.attributes.get(ATTR_LAST_TRIGGERED):
                self._last_triggered = (
                    last if isinstance(last, datetime) else dt_util.parse_datetime(last)
                )
        if self.flow.initial_state is not None:
            enable = self.flow.initial_state
        if enable and not self._start_off:
            await self._async_enable()

    @override
    async def async_will_remove_from_hass(self) -> None:
        """Stop the flow.

        Called by Home Assistant when the manager removes the entity: the flow changed or
        is gone, or the integration is unloaded. Not when Home Assistant stops.
        """
        await super().async_will_remove_from_hass()
        self._attr_is_on = False
        self._async_detach()
        ir.async_delete_issue(self.hass, DOMAIN, self._runaway_issue)
        # Without engine, a run that ends here no longer writes the state. The
        # state that was last shown is what comes back after a reload.
        engine, self._engine = self._engine, None
        if engine:
            await engine.async_unload()

    @override
    async def async_turn_on(self, **kwargs: Any) -> None:
        """Listen for the triggers.

        Called for the action `flow.turn_on`, which the switch in the panel also uses.
        """
        # Somebody switched it on again, so it gets another chance.
        self._runaway = False
        self._starts.clear()
        ir.async_delete_issue(self.hass, DOMAIN, self._runaway_issue)
        await self._async_enable()
        self.async_write_ha_state()

    @override
    async def async_turn_off(self, **kwargs: Any) -> None:
        """Stop listening, and stop what is running.

        Called for the action `flow.turn_off`, and for a flow that keeps starting.
        """
        self._attr_is_on = False
        self._async_detach()
        if self._engine:
            await self._engine.async_stop()
        self.async_write_ha_state()

    async def async_trigger(
        self, node: str | None = None, context: Context | None = None
    ) -> None:
        """Start the flow by hand, from one of its triggers.

        Called for the action `flow.trigger`, also when the flow is off.
        """
        starts = [trigger.id for trigger in self.flow.triggers]
        values = {"entity": self.entity_id, "triggers": ", ".join(starts)}
        if node is None:
            if len(starts) > 1:
                raise ServiceValidationError(
                    translation_domain=DOMAIN,
                    translation_key="trigger_needed",
                    translation_placeholders=values,
                )
            node = starts[0]
        elif node not in starts:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="trigger_unknown",
                translation_placeholders={**values, "node": node},
            )
        trigger = {"platform": None, "id": self.flow.nodes[node].config[CONF_ID]}
        self._start(node, {"trigger": trigger}, context or self._context)

    async def _async_enable(self) -> None:
        """Switch on, and listen to the triggers.

        While Home Assistant is still loading, the listening waits until it starts.
        Otherwise a flow could use a lamp or sensor that is not there yet.
        """
        if self._attr_is_on:
            return
        self._attr_is_on = True
        if self.hass.state is CoreState.not_running:
            self.hass.async_add_startup_job(HassJob(self._async_attach))
        else:
            await self._async_attach()

    async def _async_attach(self) -> None:
        """Attach the triggers. From here on Home Assistant can call _async_triggered.

        Called by Home Assistant when it starts, or right away when it already runs.
        """
        # Switched off or removed before Home Assistant was done starting.
        if not self._attr_is_on or self._detach:
            return
        self._attach_count += 1
        attempt = self._attach_count
        try:
            variables = None
            if self.flow.trigger_variables:
                variables = self.flow.trigger_variables.async_render(
                    self.hass, None, limited=True
                )
            detach = await async_initialize_triggers(
                self.hass,
                [node.config for node in self.flow.triggers],
                self._async_triggered,
                DOMAIN,
                self.flow.alias,
                self._log,
                variables=variables,
            )
        except Exception:  # noqa: BLE001
            LOGGER.exception("Flow '%s': triggers do not work", self.flow.alias)
            return
        # Switched off, or removed, while the triggers were being attached.
        if detach and (not self._attr_is_on or attempt != self._attach_count):
            detach()
            return
        self._detach = detach
        LOGGER.debug("Flow '%s' listens to its triggers", self.flow.alias)

    @callback
    def _async_detach(self) -> None:
        """Stop listening to the triggers."""
        self._attach_count += 1
        if self._detach:
            self._detach()
            self._detach = None
            LOGGER.debug("Flow '%s' no longer listens", self.flow.alias)

    async def _async_triggered(
        self, run_variables: dict[str, Any], context: Context | None = None
    ) -> None:
        """Handle a trigger that fired. Called by the trigger helper of Home Assistant."""
        if self._attr_is_on:
            # Ids do not have to be unique, the position is.
            index = int(run_variables["trigger"]["idx"].split(".")[0])
            self._start(self.flow.triggers[index].id, run_variables, context)

    @callback
    def _start(
        self, node: str, variables: dict[str, Any], parent: Context | None
    ) -> None:
        """Start a run from a trigger node. Every start comes through here."""
        if self._engine is None or self._runaway:
            return
        # Lets people see afterwards what this run changed, and what caused it.
        context = Context(
            parent_id=parent.id if parent else None,
            user_id=parent.user_id if parent else None,
        )
        state = self.hass.states.get(self.entity_id)
        # Templates can use `this`, the same as in an automation.
        variables = {"this": state.as_dict() if state else None, **variables}
        if self.flow.trigger_variables:
            try:
                variables = self.flow.trigger_variables.async_render(
                    self.hass, variables
                )
            except TemplateError as err:
                LOGGER.error("Flow '%s' stopped: %s", self.flow.alias, err)
                return
        LOGGER.debug(
            "Flow '%s': trigger '%s' fired, by %s",
            self.flow.alias,
            node,
            variables["trigger"].get("description") or "hand",
        )
        start = self._engine.async_prepare(node, variables)
        if not start.paths:
            # The panel also shows when a condition said no.
            self._runs_changed()
            return
        if self._is_runaway() or not self._engine.async_start(start, context):
            return

        self._last_triggered = dt_util.utcnow()
        self.async_set_context(context)
        # For the logbook, and for people who want to react to it.
        event = {
            ATTR_NAME: self.flow.alias,
            ATTR_ENTITY_ID: self.entity_id,
            ATTR_NODE: node,
        }
        if source := variables["trigger"].get("description"):
            event[ATTR_SOURCE] = source
        self.hass.bus.async_fire(EVENT_FLOW_TRIGGERED, event, context=context)
        self.async_write_ha_state()
        self._runs_changed()

    @property
    def _runaway_issue(self) -> str:
        """Return the id of our message under Repairs, to remove it later."""
        return f"runaway_flow_{self.flow.id}"

    @callback
    def _is_runaway(self) -> bool:
        """Count this start, and return if it was one too many.

        If so, the flow is switched off. It most likely starts itself, for example by
        switching the lamp that its trigger listens to.
        """
        now = self.hass.loop.time()
        self._starts.append(now)
        if (
            len(self._starts) < RUNAWAY_STARTS
            or now - self._starts[0] > RUNAWAY_SECONDS
        ):
            return False

        self._runaway = True
        LOGGER.error(
            "Flow '%s' is switched off, it started %s times within %s seconds",
            self.flow.alias,
            RUNAWAY_STARTS,
            RUNAWAY_SECONDS,
        )
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            self._runaway_issue,
            is_fixable=False,
            severity=ir.IssueSeverity.ERROR,
            translation_key="runaway_flow",
            translation_placeholders={
                "name": self.flow.alias,
                "starts": str(RUNAWAY_STARTS),
                "seconds": str(RUNAWAY_SECONDS),
            },
        )
        # Stop listening right now, before the next trigger. Stopping the runs can take
        # a moment, so that is done in a task.
        self._attr_is_on = False
        self._async_detach()
        self.hass.async_create_task(
            self.async_turn_off(), f"flow {self.flow.id} switch off"
        )
        return True

    @callback
    def _engine_changed(self) -> None:
        """Show that a run ended. Called by the engine."""
        if self._engine:
            self.async_write_ha_state()
            self._runs_changed()

    @callback
    def _runs_changed(self) -> None:
        """Tell the panel that a run started or ended, so it asks for the runs again."""
        async_dispatcher_send(self.hass, SIGNAL_RUNS, self.flow.id)

    def _log(self, level: int, msg: str, **kwargs: Any) -> None:
        """Log for the trigger helper of Home Assistant."""
        # Its other messages say the same as ours.
        if level > logging.INFO:
            LOGGER.log(level, "%s flow '%s'", msg, self.flow.alias, **kwargs)
