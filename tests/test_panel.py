"""Tests for the runs that are remembered, and the panel that shows them."""

from collections import Counter
from collections.abc import Callable, Mapping
from datetime import time
from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, Mock, patch

from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.websocket_api import ERR_NOT_FOUND
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError, Unauthorized
from homeassistant.util.json import json_loads
import pytest
from pytest_homeassistant_custom_component.common import async_capture_events
from test_flow import START, act, flow, go, later, load, reload

from custom_components.flow import websocket_api as api
from custom_components.flow.const import (
    DATA_MANAGER,
    DOMAIN,
    EVENT_FLOWS_RELOADED,
    STORED_REFUSALS,
    STORED_RUNS,
    STORED_STEPS,
)
from custom_components.flow.panel import async_hide_panel, async_show_panel
from custom_components.flow.run_log import plain


def ask(
    hass: HomeAssistant,
    handler: Callable[..., Any],
    admin: bool = True,
    **msg: Any,
):
    """Call a command, and return what it sends."""
    connection = Mock(user=Mock(is_admin=admin))
    handler(hass, connection, {"id": 1, "type": "flow/test", **msg})
    if connection.send_error.called:
        return connection.send_error.call_args.args[1]
    return connection.send_result.call_args.args[1]


def runs(hass: HomeAssistant, flow_id: str = "one"):
    """Return the runs as the panel gets them."""
    result = ask(hass, api.websocket_runs, flow_id=flow_id)
    from homeassistant.helpers.json import json_bytes

    return json_loads(json_bytes(result))


def outcomes(run: dict[str, Any]):
    """Return how every step ended."""
    return {step["node"]: step["outcome"] for step in run["steps"]}


GATE = {
    "start": {**START, "next": ["dark", "wait"]},
    "dark": {
        "condition": "numeric_state",
        "entity_id": "sensor.lux",
        "below": 30,
        "then": "all",
        "else": "no_side",
    },
    "no_side": act("no", next="all"),
    "wait": {"delay": 5, "next": "all"},
    "all": {"wait_for_all": None, "next": "end"},
    "end": act("end"),
}


@pytest.fixture
def calls(hass: HomeAssistant):
    """Make the action of the tests exist."""
    from pytest_homeassistant_custom_component.common import async_mock_service

    return async_mock_service(hass, "test", "mark")


async def test_run_while_busy_and_after(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    hass.states.async_set("sensor.lux", 45)
    await load(hass, flow(GATE))
    assert runs(hass) == []
    await go(hass)

    (run,) = runs(hass)
    assert (run["outcome"], run["finished"]) == ("running", None)
    assert outcomes(run) == {
        "start": "done",
        "dark": "no",
        "no_side": "done",
        "wait": "running",
        "all": "running",
    }
    dark = next(step for step in run["steps"] if step["node"] == "dark")
    assert dark["details"]["entity_id/0"]["result"] == {
        "result": False,
        "state": 45.0,
        "wanted_state_below": 30.0,
    }
    start = run["steps"][0]["details"]["trigger"]
    assert start["platform"] == "event"
    assert ["dark", "else", "no_side"] in run["links"]
    assert ["dark", "then", "all"] not in run["links"]

    await later(hass, freezer, 6)
    (run,) = runs(hass)
    assert run["outcome"] == "done"
    assert run["finished"]
    assert outcomes(run)["all"] == outcomes(run)["end"] == "done"
    assert ["all", "next", "end"] in run["links"]


async def test_run_that_fails(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    async def boom(call: ServiceCall):
        raise HomeAssistantError("lamp is broken")

    hass.services.async_register("test", "boom", boom)
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["wait", "bad"]},
                "bad": {"action": "test.boom", "next": "never"},
                "never": act("never"),
                "wait": {"delay": 5, "next": "all"},
                "all": {"wait_for_all": None},
            }
        ),
    )
    await go(hass)
    (run,) = runs(hass)
    assert run["outcome"] == "error"
    assert run["error"]["message"] == 'Node "bad" failed: lamp is broken'
    assert outcomes(run) == {"start": "done", "bad": "error", "wait": "cancelled"}
    bad = next(step for step in run["steps"] if step["node"] == "bad")
    assert bad["error"]["message"] == "lamp is broken"


@pytest.mark.parametrize(
    ("stop", "outcome", "error"),
    [
        ({"stop": "enough"}, "stopped", None),
        ({"stop": "wrong", "error": True}, "error", 'wrong (node "end")'),
    ],
)
async def test_stop_node(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    stop: dict[str, Any],
    outcome: str,
    error: Any,
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["all", "off"]},
                "all": {"wait_for_all": None},
                "off": act("off", enabled=False, next="wait"),
                "wait": {"delay": 0, "next": ["end", "all"]},
                "end": stop,
            }
        ),
    )
    await go(hass)
    (run,) = runs(hass)
    assert run["outcome"] == outcome
    assert (run["error"] or {}).get("message") == error
    assert outcomes(run)["end"] == outcome
    assert outcomes(run)["off"] == "skipped"


async def test_queued_and_cancelled(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    nodes = {"start": {**START, "next": "wait"}, "wait": {"delay": 5}}
    await load(hass, flow(nodes, mode="queued"))
    await go(hass)
    await go(hass)
    assert [run["outcome"] for run in runs(hass)] == ["queued", "running"]
    await hass.services.async_call(
        DOMAIN, "turn_off", {"entity_id": "flow.flow_one"}, blocking=True
    )
    await hass.async_block_till_done()
    assert [run["outcome"] for run in runs(hass)] == ["cancelled", "cancelled"]


async def test_only_the_last_runs_and_steps_are_kept(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "a"},
                "a": {
                    "condition": "state",
                    "entity_id": "x.y",
                    "state": "on",
                    "then": "b",
                },
                "b": act("b"),
            }
        ),
    )
    hass.states.async_set("x.y", "on")
    for _ in range(STORED_RUNS + 3):
        await go(hass)
    assert len(runs(hass)) == STORED_RUNS
    # Times that nothing had to be done do not push out the real runs.
    hass.states.async_set("x.y", "off")
    for _ in range(STORED_REFUSALS + 3):
        await go(hass)
    assert Counter(run["outcome"] for run in runs(hass)) == {
        "done": STORED_RUNS,
        "not_started": STORED_REFUSALS,
    }
    assert runs(hass)[0]["outcome"] == "not_started"

    loop = {"start": {**START, "next": "a"}, "a": act("a", next="a")}
    await reload(hass, flow(loop, max_steps=STORED_STEPS + 50))
    hass.bus.async_fire("go")
    import asyncio

    for _ in range(300):
        await asyncio.sleep(0.005)
        if runs(hass) and runs(hass)[0]["finished"]:
            break
    (run,) = runs(hass)
    assert len(run["steps"]) == STORED_STEPS
    assert run["visits"]["a"] == STORED_STEPS + 49
    assert "endless loop" in run["error"]["message"]


async def test_details_can_never_break_a_run(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    await load(hass, flow({"start": {**START, "next": "a"}, "a": act("a")}))
    with patch(
        "custom_components.flow.run_log.trace_get", side_effect=RuntimeError("bug")
    ):
        await go(hass)
    assert runs(hass)[0]["outcome"] == "done"


async def test_list(hass: HomeAssistant, calls: list[ServiceCall]):
    reloaded = async_capture_events(hass, EVENT_FLOWS_RELOADED)
    one = flow(
        {1: {**START, "next": "a"}, "a": act("a", alias="Nice")}, layout={"a": [1, 2]}
    )
    await load(hass, one, {"id": "bad", "alias": "Bad", "flow": {"a": act("a")}})
    await go(hass)
    result = ask(hass, api.websocket_list)
    (item,) = result["flows"]
    assert item["entity_id"] == "flow.flow_one"
    assert item["layout"] == {"a": [1, 2]}
    assert item["nodes"]["1"]["links"] == {"next": ["a"]}
    assert item["nodes"]["a"]["config"]["alias"] == "Nice"
    assert item["last_run"]["outcome"] == "done"
    (problem,) = result["problems"]
    assert (problem["flow_id"], problem["name"]) == ("bad", "Bad")
    assert problem["error"]["message"] == "The flow has no trigger"
    assert problem["error"]["translation_key"] == "no_trigger"
    assert len(reloaded) == 1


async def test_list_when_the_file_is_unreadable(hass: HomeAssistant):
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    with patch(
        "custom_components.flow.manager.load_flows_file", side_effect=OSError("disk")
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
    (problem,) = ask(hass, api.websocket_list)["problems"]
    assert problem["error"]["message"] == "disk"


async def test_commands_are_refused(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(hass, flow({"start": START}))
    assert ask(hass, api.websocket_runs, flow_id="none") == ERR_NOT_FOUND
    for handler in (api.websocket_list, api.websocket_runs):
        with pytest.raises(Unauthorized):
            ask(hass, handler, admin=False, flow_id="one")


def test_plain():
    class Odd(Mapping):
        def __getitem__(self, key: str):
            return object

        def __iter__(self):
            return iter([time(1, 2)])

        def __len__(self):
            return 1

    assert plain("x" * 9999) == "x" * 500
    assert plain({1: {time(1): (1, None)}}) == {"1": {"01:00:00": [1, None]}}
    assert list(plain(Odd())) == ["01:02:00"]
    deep: list = []
    deep.append(deep)
    assert isinstance(str(plain(deep)), str)


async def test_panel(hass: HomeAssistant, caplog: pytest.LogCaptureFixture):
    # Without frontend there is nothing to do.
    await async_show_panel(hass)
    async_hide_panel(hass)

    hass.config.components.add("frontend")
    hass.http = SimpleNamespace(async_register_static_paths=AsyncMock())
    with (
        patch(
            "homeassistant.components.panel_custom.async_register_panel"
        ) as show_panel,
        patch("homeassistant.components.frontend.async_remove_panel") as hide_panel,
    ):
        await async_show_panel(hass)
        await async_show_panel(hass)
        assert hass.http.async_register_static_paths.await_count == 1
        options = show_panel.call_args.kwargs
        assert options["require_admin"] is True
        assert options["module_url"].startswith("/flow_static/flow-panel.js?")
        async_hide_panel(hass)
        assert hide_panel.called

        show_panel.side_effect = ValueError("taken")
        await async_show_panel(hass)
    assert "flows do run" in caplog.text


async def test_flows_run_without_panel(hass: HomeAssistant, calls: list[ServiceCall]):
    hass.config.components.add("frontend")
    with patch("homeassistant.components.frontend.async_remove_panel"):
        await load(hass, flow({"start": {**START, "next": "a"}, "a": act("a")}))
    await go(hass)
    assert len(calls) == 1
    assert hass.data[DATA_MANAGER].component.get_entity("flow.flow_one")


async def test_subscribe(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(hass, flow({"start": {**START, "next": "a"}, "a": act("a")}))
    connection = Mock(user=Mock(is_admin=True), subscriptions={})
    api.websocket_subscribe(hass, connection, {"id": 1})
    await go(hass)
    sent = [call.args[1] for call in connection.send_event.call_args_list]
    assert sent == [{"flow_id": "one"}] * 2
    connection.subscriptions[1]()
    await go(hass)
    assert connection.send_event.call_count == 2
