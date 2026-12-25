"""Flow engine: automations as nodes and connections."""

from __future__ import annotations

import asyncio
from collections import Counter
from collections.abc import Container, Mapping
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import (
    CONF_ID,
    SERVICE_RELOAD,
    SERVICE_TOGGLE,
    SERVICE_TURN_OFF,
    SERVICE_TURN_ON,
)
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers import restore_state
from homeassistant.helpers.entity_component import EntityComponent
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.service import async_register_admin_service
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType
import probatio

from . import websocket_api
from .config import FlowConfig, FlowConfigError, async_parse_flow, load_flows_file
from .const import (
    ATTR_NODE,
    CONF_LAYOUT,
    DATA_MANAGER,
    DOMAIN,
    EVENT_FLOWS_RELOADED,
    FLOWS_FILE,
    LOAD_TIMEOUT,
    LOGGER,
    SHORT_STARTS,
    STABLE_AFTER,
)
from .editor import change_flow, create_flow, new_flow, save_flow, version_of
from .entity import FlowEntity
from .importer import async_convert, import_flow
from .panel import async_hide_panel, async_show_panel

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
SERVICE_TRIGGER = "trigger"
ISSUE_NOT_LOADED = "not_loaded"
ISSUE_SAFE_START = "safe_start"


def _same(old: Any, new: Any) -> bool:
    """Return if a flow does the same. Where its nodes are drawn does not matter."""
    if not isinstance(old, dict) or not isinstance(new, dict):
        return False
    if not isinstance(new.get(CONF_LAYOUT), dict | None):
        # Refused after a restart, so do not wait until then to tell.
        return False
    return {**old, CONF_LAYOUT: None} == {**new, CONF_LAYOUT: None}


class FlowManager:
    """Keep the flow entities in step with flows.yaml."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the manager."""
        self.hass = hass
        self.component = EntityComponent[FlowEntity](LOGGER, DOMAIN, hass)
        self._lock = asyncio.Lock()
        self._issues: set[str] = set()
        # Flows that did not load: id, then name and reason.
        self.problems: dict[str, tuple[str, str]] = {}
        self._store: Store[dict[str, int]] = Store(hass, 1, f"{DOMAIN}.starts")

    @property
    def has_problems(self) -> bool:
        """Return if the last load left something out."""
        return bool(self._issues)

    async def async_load(self, start_off: Container[str] = ()) -> None:
        """Load flows.yaml. Flows that did not change keep running."""
        async with self._lock:
            # An unreadable file raises here, which leaves all flows as they are.
            raw_flows = await self.hass.async_add_executor_job(
                load_flows_file, self.hass.config.config_dir
            )
            current = {entity.flow.id: entity for entity in self.component.entities}
            keep, new = await self._async_parse(raw_flows, current)

            # The old ones go first, because a changed flow uses the same id again.
            for flow_id, entity in current.items():
                if flow_id not in keep:
                    await entity.async_remove()
            await self.component.async_add_entities(
                [FlowEntity(flow, flow.id in start_off) for flow in new]
            )
            self._forget_deleted(raw_flows)
            for issue_id in (ISSUE_NOT_LOADED, ISSUE_SAFE_START):
                ir.async_delete_issue(self.hass, DOMAIN, issue_id)
        self.hass.bus.async_fire(EVENT_FLOWS_RELOADED)

    async def async_import(self, entity_id: str) -> str:
        """Add an automation as a flow that is switched off. Returns the flow id."""
        raw, flow = await async_convert(self.hass, entity_id)
        async with self._lock:
            await self.hass.async_add_executor_job(
                import_flow, self.hass.config.config_dir, raw
            )
        await self.async_load(start_off={flow.id})
        # Write down now that it is off. After a crash it would be on otherwise.
        await restore_state.async_get(self.hass).async_dump_states()
        return flow.id

    async def async_save(
        self,
        flow_id: str,
        version: str,
        nodes: Mapping[str, Mapping[str, Any]],
        properties: Mapping[str, Any] | None,
        layout: Mapping[str, list[int]] | None,
    ) -> None:
        """Give a flow other nodes, properties and places. It stays on or off."""
        entity = self._unchanged(flow_id, version)
        old = entity.flow.raw
        new = change_flow(entity.flow, nodes, properties, layout)
        # Never write something that would not load.
        async with asyncio.timeout(LOAD_TIMEOUT):
            await async_parse_flow(self.hass, new)
        async with self._lock:
            await self.hass.async_add_executor_job(
                save_flow, self.hass.config.config_dir, old, new
            )
        # A flow with other nodes becomes a new entity, which does not know this.
        was_on = entity.is_on
        await self.async_load(start_off=() if was_on else {flow_id})
        # With `initial_state: false` it is off now.
        if was_on:
            await self._async_ensure_on(flow_id)

    async def async_create(
        self,
        nodes: Mapping[str, Mapping[str, Any]],
        properties: Mapping[str, Any],
        layout: Mapping[str, list[int]] | None,
    ) -> str:
        """Add a new flow, that is on as a new automation is. Returns its id."""
        config_dir = self.hass.config.config_dir
        async with self._lock:
            present = await self.hass.async_add_executor_job(
                load_flows_file, config_dir
            )
            raw = new_flow(present, nodes, properties, layout)
            # Never write something that would not load.
            async with asyncio.timeout(LOAD_TIMEOUT):
                flow = await async_parse_flow(self.hass, raw)
            await self.hass.async_add_executor_job(create_flow, config_dir, raw)
        await self.async_load()
        # A flow with this name that was removed before can have been off.
        if flow.initial_state is not False:
            await self._async_ensure_on(flow.id)
        return flow.id

    async def async_delete(self, flow_id: str, version: str) -> None:
        """Remove a flow, also from the file."""
        old = self._unchanged(flow_id, version).flow.raw
        async with self._lock:
            await self.hass.async_add_executor_job(
                save_flow, self.hass.config.config_dir, old, None
            )
        await self.async_load()

    def _unchanged(self, flow_id: str, version: str) -> FlowEntity:
        """Return a flow, if it still is what the person has seen."""
        for entity in self.component.entities:
            if entity.flow.id == flow_id:
                if version != version_of(entity.flow.raw):
                    raise HomeAssistantError("The flow was changed in the meantime")
                return entity
        raise FlowConfigError(f"There is no flow {flow_id}")

    async def _async_ensure_on(self, flow_id: str) -> None:
        """Switch a flow on if it is not."""
        for entity in self.component.entities:
            if entity.flow.id == flow_id and entity.available and not entity.is_on:
                await entity.async_turn_on()

    async def async_load_safely(self) -> None:
        """Load flows.yaml, and report instead of raise when that fails.

        The integration itself stays loaded, so the reload action still works.
        """
        try:
            await self.async_load()
        except Exception as err:
            if isinstance(err, FlowConfigError):
                LOGGER.error("No flows are loaded: %s", err)
            else:
                LOGGER.exception("Unexpected error while loading the flows")
            self.problems = {FLOWS_FILE: (FLOWS_FILE, str(err) or type(err).__name__)}
            self._create_issue(
                ISSUE_NOT_LOADED,
                ISSUE_NOT_LOADED,
                {"error": str(err) or type(err).__name__, "file": FLOWS_FILE},
            )

    async def async_is_start_allowed(self) -> bool:
        """Count this start of Home Assistant, and say if flows may take part.

        A flow that makes Home Assistant crash or restart would do so again after
        every start. This breaks that circle.
        """
        try:
            data = await self._store.async_load() or {}
            count = int(data.get("count", 0))
            await self._store.async_save({"count": count + 1})
        except Exception:
            LOGGER.exception("Cannot keep track of the starts of Home Assistant")
            # Our own problem is no reason to leave the flows out.
            return True
        if count < SHORT_STARTS:
            return True
        LOGGER.error("Home Assistant keeps restarting, the flows are left out")
        self._create_issue(ISSUE_SAFE_START, ISSUE_SAFE_START, {"count": str(count)})
        return False

    async def async_start_was_stable(self, *_: Any) -> None:
        """Forget the short starts."""
        await self._store.async_save({"count": 0})

    @callback
    def _create_issue(self, issue_id: str, key: str, values: dict[str, str]) -> None:
        """Show a problem under Repairs."""
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            issue_id,
            is_fixable=False,
            severity=ir.IssueSeverity.ERROR,
            translation_key=key,
            translation_placeholders=values,
        )

    def _forget_deleted(self, raw_flows: list[Any]) -> None:
        """Clean up after flows that are gone from the file, not invalid ones."""
        # A typo must not cost a flow its area, its name or its history.
        ids = {str(raw.get(CONF_ID)) for raw in raw_flows if isinstance(raw, dict)}
        registry = er.async_get(self.hass)
        for item in list(registry.entities.values()):
            if (item.domain, item.platform) == (
                DOMAIN,
                DOMAIN,
            ) and item.unique_id not in ids:
                registry.async_remove(item.entity_id)

    async def _async_parse(
        self, raw_flows: list[Any], current: dict[str, FlowEntity]
    ) -> tuple[set[str], list[FlowConfig]]:
        """Split the flows in those to keep and those to (re)create."""
        keep: set[str] = set()
        new: list[FlowConfig] = []
        problems: dict[str, tuple[str, str]] = {}
        ids = Counter(
            str(raw[CONF_ID])
            for raw in raw_flows
            if isinstance(raw, dict) and CONF_ID in raw
        )

        for index, raw in enumerate(raw_flows):
            has_id = isinstance(raw, dict) and CONF_ID in raw
            flow_id = str(raw[CONF_ID]) if has_id else f"#{index + 1}"
            if ids[flow_id] > 1:
                problems[flow_id] = (flow_id, "This id is used more than once")
                continue
            if (entity := current.get(flow_id)) and _same(entity.flow.raw, raw):
                entity.flow.raw = raw
                keep.add(flow_id)
                continue
            try:
                # Home Assistant can be waiting for this to start.
                async with asyncio.timeout(LOAD_TIMEOUT):
                    new.append(await async_parse_flow(self.hass, raw))
            except Exception as err:
                # Whatever it is, the other flows must still load.
                if not isinstance(err, FlowConfigError):
                    LOGGER.exception("Unexpected error in flow '%s'", flow_id)
                name = (raw.get("alias") if has_id else None) or flow_id
                problems[flow_id] = (str(name), str(err) or type(err).__name__)

        self._report(problems)
        return keep, new

    def _report(self, problems: dict[str, tuple[str, str]]) -> None:
        """Show flows that are not valid under Repairs."""
        self.problems = problems
        issues = set()
        for flow_id, (name, error) in problems.items():
            LOGGER.error("Flow '%s' is not loaded: %s", name, error)
            issue_id = f"invalid_flow_{flow_id}"
            issues.add(issue_id)
            self._create_issue(
                issue_id,
                "invalid_flow",
                {"name": name, "error": error, "file": FLOWS_FILE},
            )
        for issue_id in self._issues - issues:
            ir.async_delete_issue(self.hass, DOMAIN, issue_id)
        self._issues = issues

    async def async_unload(self) -> None:
        """Remove all flows."""
        async with self._lock:
            for entity in list(self.component.entities):
                await entity.async_remove()
            self._report({})
            for issue_id in (ISSUE_NOT_LOADED, ISSUE_SAFE_START):
                ir.async_delete_issue(self.hass, DOMAIN, issue_id)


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
