"""Tests for adding automations of Home Assistant as flows."""

from collections.abc import Callable
from pathlib import Path
from typing import Any
from unittest.mock import AsyncMock, Mock, patch

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_mock_service,
)
from test_flow import names, settle
from test_panel import ask

from custom_components.flow import websocket_api as api
from custom_components.flow.const import DOMAIN
from custom_components.flow.flows_file import append_flow

HALL = {
    "id": "100",
    "alias": "Hall light",
    "initial_state": True,
    "triggers": [{"trigger": "event", "event_type": "go"}],
    "actions": [{"action": "test.mark", "data": {"name": "{{ 'on' }}"}}],
}
ODD = {
    "id": "101",
    "alias": "Answers",
    "triggers": [{"trigger": "event", "event_type": "x"}],
    "actions": [{"set_conversation_response": "hi"}],
}
MINE = """# My own flows
- id: mine
  alias: Mine   # keep this
  flow:
    start: {trigger: event, event_type: mine}
"""


@pytest.fixture
async def setup(hass: HomeAssistant, tmp_path: Path):
    """Set up automations, and flows from a real file."""
    hass.config.config_dir = str(tmp_path)
    (tmp_path / "flows.yaml").write_text(MINE)
    automations = {"automation": [HALL, ODD, {"alias": "Broken", "triggers": []}]}
    assert await async_setup_component(hass, "automation", automations)
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return tmp_path / "flows.yaml"


async def command(hass: HomeAssistant, handler: Callable[..., Any], **msg: Any):
    """Call an asynchronous command, and return what it sends."""
    connection = Mock(user=Mock(is_admin=True))
    handler(hass, connection, {"id": 1, "type": "flow/test", **msg})
    await hass.async_block_till_done(wait_background_tasks=True)
    if connection.send_error.called:
        return connection.send_error.call_args.kwargs["message"]
    return next(iter(connection.send_result.call_args.args[1:]), None)


async def test_list_tells_what_is_possible(hass: HomeAssistant, setup: Path):
    found = {item["name"]: item for item in ask(hass, api.websocket_automations)}
    assert found["Hall light"]["problem"] is None
    assert "conversation" in found["Answers"]["problem"]["message"]
    assert "could not load" in found["Broken"]["problem"]["message"]


async def test_add_an_automation(hass: HomeAssistant, setup: Path):
    calls = async_mock_service(hass, "test", "mark")
    hall = {"entity_id": "automation.hall_light"}
    preview = await command(hass, api.websocket_convert, **hall)
    assert preview["nodes"]["event"]["links"] == {"next": ["test_mark"]}
    assert "alias: Hall light" in preview["yaml"]
    assert setup.read_text() == MINE

    with patch(
        "homeassistant.helpers.restore_state.RestoreStateData.async_dump_states",
        AsyncMock(),
    ) as saved:
        result = await command(hass, api.websocket_import, **hall)
    assert result == {"flow_id": "100"}
    assert saved.called
    text = setup.read_text()
    assert text.startswith(MINE)
    assert "initial_state" not in text

    # Off, so the action happens once and not twice.
    assert hass.states.get("flow.hall_light").state == "off"
    hass.bus.async_fire("go")
    await settle(hass)
    assert names(calls) == ["on"]
    await hass.services.async_call(
        DOMAIN, "turn_on", {"entity_id": "flow.hall_light"}, blocking=True
    )
    hass.bus.async_fire("go")
    await settle(hass)
    assert len(calls) == 3

    again = await command(hass, api.websocket_import, **hall)
    assert 'already a flow with id "100"' in again


async def test_errors_are_passed_on(hass: HomeAssistant, setup: Path):
    for handler in (api.websocket_convert, api.websocket_import):
        assert "no automation" in await command(hass, handler, entity_id="x.y")
        odd = await command(hass, handler, entity_id="automation.answers")
        assert "conversation" in odd
    assert setup.read_text() == MINE


async def test_without_automations(hass: HomeAssistant):
    assert ask(hass, api.websocket_automations) == []


FLOW = {
    "id": "new",
    "alias": "on",
    "flow": {"a": {"trigger": "time", "at": "22:00:00"}},
}


@pytest.mark.parametrize("before", [None, "", "[]\n", "# Only this\n", "# This\n[]"])
def test_first_flow_in_the_file(tmp_path: Path, before: str):
    path = tmp_path / "flows.yaml"
    if before is not None:
        path.write_text(before)
    append_flow(str(tmp_path), FLOW)
    text = path.read_text()
    assert ("#" in text) is ("#" in (before or ""))
    with pytest.raises(HomeAssistantError, match="id_taken"):
        append_flow(str(tmp_path), FLOW)
    assert path.read_text() == text


@pytest.mark.parametrize(
    "before", ["[{id: a, flow: {}}]", "!include_dir_list flows", "- id: ["]
)
def test_a_file_that_cannot_be_added_to_stays_as_it_is(tmp_path: Path, before: str):
    path = tmp_path / "flows.yaml"
    path.write_text(before)
    (tmp_path / "flows").mkdir()
    (tmp_path / "flows" / "a.yaml").write_text("{id: a, flow: {}}")
    with pytest.raises(HomeAssistantError):
        append_flow(str(tmp_path), FLOW)
    assert path.read_text() == before


def test_secrets_are_not_copied(tmp_path: Path):
    (tmp_path / "secrets.yaml").write_text("door: very-secret\nshort: 'a'\n")
    (Path(tmp_path) / "flows.yaml").write_text("- id: x\n  key: !secret door\n")
    leak = {**FLOW, "flow": {"a": {"data": [{"code": "very-secret"}]}}}
    with pytest.raises(HomeAssistantError, match="secret_readable"):
        append_flow(str(tmp_path), leak)
    append_flow(str(tmp_path), FLOW)
    assert "!secret door" in (tmp_path / "flows.yaml").read_text()
    assert not (tmp_path / "flows.yaml.new").exists()
