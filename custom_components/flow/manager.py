"""Keeps the flows that run the same as those in flows.yaml.

Everything that reads or changes that file goes through the FlowManager: loading at a
start, the reload action, and every change in the panel. Mistakes are shown under
Repairs.
"""

import asyncio
from collections import Counter
from collections.abc import Container, Mapping
from typing import Any

from homeassistant.const import CONF_ID
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import (
    entity_registry as er,
    issue_registry as ir,
    restore_state,
)
from homeassistant.helpers.entity_component import EntityComponent
from homeassistant.helpers.storage import Store

from .config import FlowConfig, async_parse_flow
from .const import (
    CONF_LAYOUT,
    DOMAIN,
    EVENT_FLOWS_RELOADED,
    FLOWS_FILE,
    LOAD_TIMEOUT,
    LOGGER,
    SHORT_STARTS,
)
from .editor import change_flow, create_flow, flow_text, new_flow, save_flow, version_of
from .entity import FlowEntity
from .errors import FlowConfigError, FlowEditError, async_localize
from .flows_file import append_flow, load_flows_file
from .importer import async_convert

ISSUE_NOT_LOADED = "not_loaded"
ISSUE_SAFE_START = "safe_start"


def _same(old: Any, new: Any) -> bool:
    """Return if a flow still does the same, so that it can keep running.

    Only moving nodes in the editor does not change what a flow does.
    """
    if not isinstance(old, dict) or not isinstance(new, dict):
        return False
    if not isinstance(new.get(CONF_LAYOUT), dict | None):
        # A flow with a mistake in its layout is refused. So load it again, and people
        # see that now, instead of after the next restart.
        return False
    return {**old, CONF_LAYOUT: None} == {**new, CONF_LAYOUT: None}


class FlowManager:
    """The one place that loads, adds, changes and removes flows. There is one of it."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the manager."""
        self.hass = hass
        # A helper of Home Assistant that keeps entities of one kind together.
        self.component = EntityComponent[FlowEntity](LOGGER, DOMAIN, hass)
        # One at a time may use flows.yaml, or a change could overwrite another one.
        self._lock = asyncio.Lock()
        # What we show under Repairs now, to remove it when it is solved.
        self._issues: set[str] = set()
        # Flows that could not be loaded, by their id: the name and the reason. For the
        # panel.
        self.problems: dict[str, tuple[str, Exception]] = {}
        # How often Home Assistant started, see SHORT_STARTS. In a file, because it has
        # to be there after a crash.
        self._store: Store[dict[str, int]] = Store(hass, 1, f"{DOMAIN}.starts")

    @property
    def has_problems(self) -> bool:
        """Return if flows were left out the last time, because they could not be loaded."""
        return bool(self._issues)

    async def async_load(self, start_off: Container[str] = ()) -> None:
        """Load flows.yaml. Flows that did not change keep running.

        Called at a start, by the reload action, and after every change in the panel.
        Flows in `start_off` begin switched off.
        """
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
            LOGGER.debug(
                "Read %s: %s flows are the same, new or changed are %s, refused are %s",
                FLOWS_FILE,
                len(keep),
                [flow.id for flow in new],
                list(self.problems),
            )
            for issue_id in (ISSUE_NOT_LOADED, ISSUE_SAFE_START):
                ir.async_delete_issue(self.hass, DOMAIN, issue_id)
        self.hass.bus.async_fire(EVENT_FLOWS_RELOADED)

    async def async_import(self, entity_id: str) -> str:
        """Add an automation as a flow that is switched off. Returns the flow id."""
        raw, flow = await async_convert(self.hass, entity_id)
        async with self._lock:
            await self.hass.async_add_executor_job(
                append_flow, self.hass.config.config_dir, raw
            )
        LOGGER.debug("Added '%s' to %s, from %s", flow.id, FLOWS_FILE, entity_id)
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
        LOGGER.debug("Changed '%s' in %s", flow_id, FLOWS_FILE)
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
        LOGGER.debug("Added '%s' to %s", flow.id, FLOWS_FILE)
        await self.async_load()
        # A flow with this name that was removed before can have been off.
        if flow.initial_state is not False:
            await self._async_ensure_on(flow.id)
        return flow.id

    async def async_text(
        self,
        flow_id: str | None,
        version: str | None,
        nodes: Mapping[str, Mapping[str, Any]] | None,
        properties: Mapping[str, Any] | None,
        layout: Mapping[str, list[int]] | None,
    ) -> str:
        """Return a flow as text, with changes that are not saved yet.

        Those can still be wrong, and that is fine: somebody is working on it.
        """
        config_dir = self.hass.config.config_dir
        old: dict[str, Any] | None = None
        if flow_id is None:
            present = await self.hass.async_add_executor_job(
                load_flows_file, config_dir
            )
            new = new_flow(present, nodes or {}, properties or {}, layout)
        else:
            flow = self._unchanged(flow_id, version).flow
            old = new = flow.raw
            if nodes is not None:
                new = change_flow(flow, nodes, properties, layout)
        return await self.hass.async_add_executor_job(flow_text, config_dir, old, new)

    async def async_delete(self, flow_id: str, version: str) -> None:
        """Remove a flow, also from the file."""
        old = self._unchanged(flow_id, version).flow.raw
        async with self._lock:
            await self.hass.async_add_executor_job(
                save_flow, self.hass.config.config_dir, old, None
            )
        LOGGER.debug("Removed '%s' from %s", flow_id, FLOWS_FILE)
        await self.async_load()

    def _unchanged(self, flow_id: str, version: str | None) -> FlowEntity:
        """Return a flow, if it is still the version that the person was looking at.

        Otherwise saving would undo what somebody else changed in the meantime. No
        version means: whatever it is now.
        """
        for entity in self.component.entities:
            if entity.flow.id == flow_id:
                if version not in (None, version_of(entity.flow.raw)):
                    raise FlowEditError("changed_meanwhile")
                return entity
        raise FlowConfigError("unknown_flow", flow=flow_id)

    async def _async_ensure_on(self, flow_id: str) -> None:
        """Switch a flow on, if loading it did not do that already."""
        for entity in self.component.entities:
            if entity.flow.id == flow_id and entity.available and not entity.is_on:
                await entity.async_turn_on()

    async def async_load_safely(self) -> None:
        """Load flows.yaml, and report instead of raise when that fails.

        The integration itself stays loaded, so the reload action still works.
        """
        try:
            await self.async_load()
        except Exception as err:  # noqa: BLE001
            if isinstance(err, FlowConfigError):
                LOGGER.error("No flows are loaded: %s", err)
            else:
                LOGGER.exception("Unexpected error while loading the flows")
            self.problems = {FLOWS_FILE: (FLOWS_FILE, err)}
            self._create_issue(
                ISSUE_NOT_LOADED,
                ISSUE_NOT_LOADED,
                {"error": async_localize(self.hass, err), "file": FLOWS_FILE},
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
        except Exception:  # noqa: BLE001
            LOGGER.exception("Cannot keep track of the starts of Home Assistant")
            # Our own problem is no reason to leave the flows out.
            return True
        LOGGER.debug("%s starts of Home Assistant before this one were short", count)
        if count < SHORT_STARTS:
            return True
        LOGGER.error("Home Assistant keeps restarting, the flows are left out")
        self._create_issue(ISSUE_SAFE_START, ISSUE_SAFE_START, {"count": str(count)})
        return False

    async def async_start_was_stable(self, *_: Any) -> None:
        """Start counting from zero. Called when Home Assistant has run for a while."""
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
        """Remove the entities of flows that are no longer in flows.yaml."""
        # Not those of a flow with a mistake. It is still in the file, and must not lose
        # its area, its name or its history because of a typo.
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
        """Check the flows from the file, and see which ones changed.

        Returns the ids of those that can keep running, and the flows that have to be
        made (again). Flows with a mistake are in neither, and are reported.
        """
        keep: set[str] = set()
        new: list[FlowConfig] = []
        problems: dict[str, tuple[str, Exception]] = {}
        ids = Counter(
            str(raw[CONF_ID])
            for raw in raw_flows
            if isinstance(raw, dict) and CONF_ID in raw
        )

        for index, raw in enumerate(raw_flows):
            has_id = isinstance(raw, dict) and CONF_ID in raw
            flow_id = str(raw[CONF_ID]) if has_id else f"#{index + 1}"
            if ids[flow_id] > 1:
                problems[flow_id] = (flow_id, FlowConfigError("double_id"))
                continue
            if (entity := current.get(flow_id)) and _same(entity.flow.raw, raw):
                entity.flow.raw = raw
                keep.add(flow_id)
                continue
            try:
                # Checking can hang on another integration, and Home Assistant can be
                # waiting for us to start.
                async with asyncio.timeout(LOAD_TIMEOUT):
                    new.append(await async_parse_flow(self.hass, raw))
            except Exception as err:  # noqa: BLE001
                # Whatever it is, the other flows must still load.
                if not isinstance(err, FlowConfigError):
                    LOGGER.exception("Unexpected error in flow '%s'", flow_id)
                name = (raw.get("alias") if has_id else None) or flow_id
                problems[flow_id] = (str(name), err)

        self._report(problems)
        return keep, new

    def _report(self, problems: dict[str, tuple[str, Exception]]) -> None:
        """Show every flow with a mistake under Repairs, and remove what was solved."""
        self.problems = problems
        issues = set()
        for flow_id, (name, error) in problems.items():
            LOGGER.error("Flow '%s' is not loaded: %s", name, error)
            issue_id = f"invalid_flow_{flow_id}"
            issues.add(issue_id)
            self._create_issue(
                issue_id,
                "invalid_flow",
                {
                    "name": name,
                    "error": async_localize(self.hass, error),
                    "file": FLOWS_FILE,
                },
            )
        for issue_id in self._issues - issues:
            ir.async_delete_issue(self.hass, DOMAIN, issue_id)
        self._issues = issues

    async def async_unload(self) -> None:
        """Stop and remove all flows. Called when the integration is unloaded."""
        async with self._lock:
            for entity in list(self.component.entities):
                await entity.async_remove()
            self._report({})
            for issue_id in (ISSUE_NOT_LOADED, ISSUE_SAFE_START):
                ir.async_delete_issue(self.hass, DOMAIN, issue_id)
