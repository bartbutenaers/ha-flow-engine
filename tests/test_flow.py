"""Tests for the flow engine, run inside a real Home Assistant."""

import asyncio
from datetime import timedelta
import logging
from pathlib import Path
from typing import Any
from unittest.mock import patch

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import Context, CoreState, HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import entity_registry as er, issue_registry as ir
from homeassistant.setup import async_setup_component
from homeassistant.util import yaml as yaml_util
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_capture_events,
    async_fire_time_changed,
    async_mock_service,
)

from custom_components.flow import config as flow_config, flows_file
from custom_components.flow.const import DOMAIN, EVENT_FLOW_TRIGGERED

START = {"trigger": "event", "event_type": "go"}


def act(name: str, **extra: Any):
    """Return an action that leaves a mark."""
    return {"action": "test.mark", "data": {"name": name}, **extra}


def flow(nodes: dict[str, Any], **extra: Any):
    """Return a flow."""
    return {"id": "one", "alias": "Flow one", "flow": nodes, **extra}


async def load(hass: HomeAssistant, *flows: Any):
    """Set up the integration with these flows."""
    with patch(
        "custom_components.flow.manager.load_flows_file", return_value=list(flows)
    ):
        entry = MockConfigEntry(domain=DOMAIN)
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
    return entry


async def reload(hass: HomeAssistant, *flows: Any):
    """Reload with these flows."""
    with patch(
        "custom_components.flow.manager.load_flows_file", return_value=list(flows)
    ):
        await hass.services.async_call(DOMAIN, "reload", blocking=True)
        await hass.async_block_till_done()


async def settle(hass: HomeAssistant):
    """Let the runs go on until they wait for time or end."""
    for _ in range(80):
        await asyncio.sleep(0)
    await hass.async_block_till_done()


async def go(hass: HomeAssistant, event: str = "go", **data: Any):
    """Fire a trigger."""
    hass.bus.async_fire(event, data)
    await settle(hass)


async def later(hass: HomeAssistant, freezer: FrozenDateTimeFactory, seconds: float):
    """Move the clock."""
    freezer.tick(timedelta(seconds=seconds))
    async_fire_time_changed(hass)
    await settle(hass)


def names(calls: list[ServiceCall]):
    """Return the marks."""
    return [call.data["name"] for call in calls]


@pytest.fixture
def calls(hass: HomeAssistant):
    """Collect marks."""
    return async_mock_service(hass, "test", "mark")


async def test_then_and_else(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "dark"},
                "dark": {
                    "condition": "numeric_state",
                    "entity_id": "sensor.lux",
                    "below": 30,
                    "then": "yes_side",
                    "else": "no_side",
                },
                "yes_side": act("yes"),
                "no_side": act("no"),
            }
        ),
    )
    hass.states.async_set("sensor.lux", 10)
    await go(hass)
    hass.states.async_set("sensor.lux", 90)
    await go(hass)
    assert names(calls) == ["yes", "no"]


async def test_condition_that_cannot_be_checked_is_no(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "dark"},
                "dark": {
                    "condition": "numeric_state",
                    "entity_id": "sensor.gone",
                    "below": 30,
                    "then": "a",
                    "else": "b",
                },
                "a": act("a"),
                "b": act("b"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["b"]
    assert "counts as not met" in caplog.text


async def test_wait_for_all_waits_for_slow_path(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["quick", "slow"]},
                "quick": act("quick", next="all"),
                "slow": {"delay": 10, "next": "slow_done"},
                "slow_done": act("slow", next="all"),
                "all": {"wait_for_all": None, "next": "end"},
                "end": act("end"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["quick"]
    assert hass.states.get("flow.flow_one").attributes["current"] == 1
    await later(hass, freezer, 11)
    assert names(calls) == ["quick", "slow", "end"]
    assert hass.states.get("flow.flow_one").attributes["current"] == 0


async def test_wait_for_all_ignores_blocked_path(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    """A condition without else ends its path, the others must go on."""
    hass.states.async_set("switch.x", "off")
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["a", "gate"]},
                "a": act("a", next="all"),
                "gate": {
                    "condition": "state",
                    "entity_id": "switch.x",
                    "state": "on",
                    "then": "all",
                },
                "all": {"wait_for_all": None, "next": "end"},
                "end": act("end"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["a", "end"]


async def test_wait_for_all_does_not_wait_for_unrelated_path(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["a", "other"]},
                "a": act("a", next="all"),
                "other": {"delay": 60, "next": "other_end"},
                "other_end": act("other"),
                "all": {"wait_for_all": None, "next": "end"},
                "end": act("end"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["a", "end"]
    await later(hass, freezer, 61)
    assert names(calls)[-1] == "other"


async def test_nested_wait_for_all(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["a", "b", "c"]},
                "a": act("a", next="first"),
                "b": act("b", next="first"),
                "c": act("c", next="second"),
                "first": {"wait_for_all": None, "next": "d"},
                "d": act("d", next="second"),
                "second": {"wait_for_all": None, "next": "end"},
                "end": act("end"),
            }
        ),
    )
    await go(hass)
    assert sorted(names(calls)[:3]) == ["a", "b", "c"]
    assert names(calls)[3:] == ["d", "end"]


async def test_wait_nodes_in_one_loop_do_not_deadlock(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    hass.states.async_set("switch.again", "off")
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["w1", "w2"]},
                "w1": {"wait_for_all": None, "next": "a"},
                "a": act("a", next="w2"),
                "w2": {"wait_for_all": None, "next": "b"},
                "b": act("b", next="again"),
                "again": {
                    "condition": "state",
                    "entity_id": "switch.again",
                    "state": "on",
                    "then": "w1",
                },
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["a", "b"]
    assert hass.states.get("flow.flow_one").attributes["current"] == 0


async def test_loop_until_condition(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    hass.states.async_set("binary_sensor.door", "on")
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "wait"},
                "wait": {"delay": 5, "next": "open"},
                "open": {
                    "condition": "state",
                    "entity_id": "binary_sensor.door",
                    "state": "on",
                    "then": "warn",
                    "else": "closed",
                },
                "warn": act("warn", next="wait"),
                "closed": act("closed"),
            }
        ),
    )
    await go(hass)
    await later(hass, freezer, 6)
    await later(hass, freezer, 6)
    hass.states.async_set("binary_sensor.door", "off")
    await later(hass, freezer, 6)
    assert names(calls) == ["warn", "warn", "closed"]


async def test_endless_loop_is_stopped(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    await load(
        hass,
        flow({"start": {**START, "next": "a"}, "a": act("a", next="a")}, max_steps=20),
    )
    hass.bus.async_fire("go")
    for _ in range(600):
        await asyncio.sleep(0)
    assert len(calls) == 19
    assert "Stopped after 20 steps" in caplog.text
    assert hass.states.get("flow.flow_one").attributes["current"] == 0


async def test_failing_action_stops_all_paths(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    caplog: pytest.LogCaptureFixture,
):
    async def boom(call: ServiceCall):
        raise HomeAssistantError("lamp is broken")

    hass.services.async_register("test", "boom", boom)
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["bad", "slow"]},
                "bad": {"action": "test.boom", "next": "a"},
                "a": act("a"),
                "slow": {"delay": 5, "next": "b"},
                "b": act("b"),
            }
        ),
    )
    await go(hass)
    await later(hass, freezer, 10)
    assert names(calls) == []
    assert 'Node "bad" failed: lamp is broken' in caplog.text


async def test_unknown_action_and_continue_on_error(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    async def boom(call: ServiceCall):
        raise HomeAssistantError("lamp is broken")

    hass.services.async_register("test", "boom", boom)
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "bad"},
                "bad": {
                    "action": "test.boom",
                    "continue_on_error": True,
                    "next": "a",
                },
                "a": act("a", next="worse"),
                "worse": {"action": "test.missing", "next": "b"},
                "b": act("b"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["a"]
    assert 'Node "worse" failed' in caplog.text


async def test_stop_ends_the_whole_run(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    caplog: pytest.LogCaptureFixture,
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["end", "slow"]},
                "end": {"stop": "enough"},
                "slow": {"delay": 5, "next": "a"},
                "a": act("a"),
            }
        ),
    )
    await go(hass)
    await later(hass, freezer, 10)
    assert names(calls) == []
    assert "ERROR" not in caplog.text


async def test_disabled_nodes(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "off_action"},
                "never": {
                    "trigger": "event",
                    "event_type": "no",
                    "enabled": False,
                    "next": "a",
                },
                "off_action": act("off", enabled=False, next="off_cond"),
                "off_cond": {
                    "condition": "state",
                    "entity_id": "switch.none",
                    "state": "on",
                    "enabled": False,
                    "then": "a",
                },
                "a": act("a"),
            }
        ),
    )
    await go(hass)
    await go(hass, "no")
    assert names(calls) == ["a"]


async def test_several_triggers_and_trigger_condition(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    await load(
        hass,
        flow(
            {
                "first": {**START, "next": "which"},
                "second": {"trigger": "event", "event_type": "go2", "next": "which"},
                "which": {
                    "condition": "trigger",
                    "id": "second",
                    "then": "b",
                    "else": "a",
                },
                "a": act("a"),
                "b": act("b"),
            }
        ),
    )
    await go(hass)
    await go(hass, "go2")
    assert names(calls) == ["a", "b"]


async def test_wait_timeout_ends_path(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    def nodes(go_on: Any):
        return {
            "start": {**START, "next": "wait"},
            "wait": {
                "wait_for_trigger": [{"trigger": "event", "event_type": "never"}],
                "timeout": 5,
                "continue_on_timeout": go_on,
                "next": "a",
            },
            "a": act("a"),
        }

    await load(hass, flow(nodes(False)))
    await go(hass)
    await later(hass, freezer, 6)
    assert names(calls) == []
    await reload(hass, flow(nodes(True)))
    await go(hass)
    await later(hass, freezer, 6)
    assert names(calls) == ["a"]


async def test_response_is_passed_on(hass: HomeAssistant, calls: list[ServiceCall]):
    async def answer(call: ServiceCall):
        return {"value": "hello"}

    hass.services.async_register("test", "answer", answer, supports_response="only")
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "ask"},
                "ask": {
                    "action": "test.answer",
                    "response_variable": "reply",
                    "next": "a",
                },
                "a": act("{{ reply.value }}"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["hello"]


@pytest.mark.parametrize(
    ("mode", "expected"),
    [
        ("single", ["1"]),
        ("restart", ["2"]),
        ("parallel", ["1", "2"]),
        ("queued", ["1", "2"]),
    ],
)
async def test_modes(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    mode: str,
    expected: Any,
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "wait"},
                "wait": {"delay": 5, "next": "a"},
                "a": act("{{ trigger.event.data.n }}"),
            },
            mode=mode,
        ),
    )
    await go(hass, n="1")
    await go(hass, n="2")
    await later(hass, freezer, 6)
    if mode == "queued":
        assert [str(n) for n in names(calls)] == ["1"]
    await later(hass, freezer, 6)
    assert [str(n) for n in names(calls)] == expected
    assert hass.states.get("flow.flow_one").attributes["current"] == 0


async def test_max_runs(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "wait"},
                "wait": {"delay": 5, "next": "a"},
                "a": act("a"),
            },
            mode="parallel",
            max=2,
        ),
    )
    for _ in range(3):
        await go(hass)
    await later(hass, freezer, 6)
    assert names(calls) == ["a", "a"]


async def test_off_stops_and_on_listens_again(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "wait"},
                "wait": {"delay": 5, "next": "a"},
                "a": act("a"),
            }
        ),
    )
    target = {"entity_id": "flow.flow_one"}
    await go(hass)
    await hass.services.async_call(DOMAIN, "turn_off", target, blocking=True)
    assert hass.states.get("flow.flow_one").state == "off"
    await go(hass)
    await later(hass, freezer, 6)
    assert names(calls) == []
    await hass.services.async_call(DOMAIN, "turn_on", target, blocking=True)
    await go(hass)
    await later(hass, freezer, 6)
    assert names(calls) == ["a"]


async def test_trigger_by_hand(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(
        hass,
        flow(
            {
                "first": {**START, "next": "a"},
                "second": {"trigger": "event", "event_type": "go2", "next": "b"},
                "a": act("a"),
                "b": act("b"),
            }
        ),
    )
    target = {"entity_id": "flow.flow_one"}
    with pytest.raises(ServiceValidationError, match="more than one trigger"):
        await hass.services.async_call(DOMAIN, "trigger", target, blocking=True)
    with pytest.raises(ServiceValidationError, match='no trigger "a"'):
        await hass.services.async_call(
            DOMAIN, "trigger", {**target, "node": "a"}, blocking=True
        )
    await hass.services.async_call(
        DOMAIN, "trigger", {**target, "node": "second"}, blocking=True
    )
    await settle(hass)
    assert names(calls) == ["b"]


async def test_flow_that_restarts_itself(hass: HomeAssistant, calls: list[ServiceCall]):
    """Must not wait for itself."""
    hass.states.async_set("switch.once", "on")

    async def clear(call: ServiceCall):
        hass.states.async_set("switch.once", "off")

    hass.services.async_register("test", "clear", clear)
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "first"},
                "first": {
                    "condition": "state",
                    "entity_id": "switch.once",
                    "state": "on",
                    "then": "clear",
                    "else": "a",
                },
                "clear": {"action": "test.clear", "next": "self"},
                "self": {
                    "action": "flow.trigger",
                    "target": {"entity_id": "flow.flow_one"},
                    "next": "never",
                },
                "never": act("never"),
                "a": act("a"),
            },
            mode="restart",
        ),
    )
    await go(hass)
    assert names(calls) == ["a"]


async def test_context_leads_back_to_the_flow(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    events = async_capture_events(hass, EVENT_FLOW_TRIGGERED)
    await load(hass, flow({"start": {**START, "next": "a"}, "a": act("a")}))
    parent = Context()
    hass.bus.async_fire("go", context=parent)
    await settle(hass)
    assert calls[0].context.parent_id == parent.id
    assert events[0].context.id == calls[0].context.id
    assert events[0].data["entity_id"] == "flow.flow_one"
    assert events[0].data["source"] == "event 'go'"
    state = hass.states.get("flow.flow_one")
    assert state.attributes["last_triggered"] is not None


async def test_reload_only_touches_changed_flows(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    def slow(flow_id: str, mark: Any):
        return {
            "id": flow_id,
            "alias": flow_id,
            "flow": {
                "start": {**START, "next": "wait"},
                "wait": {"delay": 5, "next": "a"},
                "a": act(mark),
            },
        }

    await load(hass, slow("same", "same"), slow("changed", "old"), slow("gone", "gone"))
    await go(hass)
    await reload(hass, slow("same", "same"), slow("changed", "new"))
    assert hass.states.get("flow.gone") is None
    assert hass.states.get("flow.changed").state == "on"
    await later(hass, freezer, 6)
    assert names(calls) == ["same"]


async def test_reload_keeps_a_flow_off(hass: HomeAssistant, calls: list[ServiceCall]):
    nodes = {"start": {**START, "next": "a"}, "a": act("a")}
    await load(hass, flow(nodes))
    await hass.services.async_call(
        DOMAIN, "turn_off", {"entity_id": "flow.flow_one"}, blocking=True
    )
    await reload(hass, flow({**nodes, "a": act("new")}))
    assert hass.states.get("flow.flow_one").state == "off"
    await go(hass)
    assert names(calls) == []


async def test_unreadable_file_changes_nothing(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    await load(hass, flow({"start": {**START, "next": "a"}, "a": act("a")}))
    with (
        patch(
            "custom_components.flow.manager.load_flows_file",
            side_effect=flow_config.FlowConfigError("bad yaml"),
        ),
        pytest.raises(HomeAssistantError, match="bad yaml"),
    ):
        await hass.services.async_call(DOMAIN, "reload", blocking=True)
    await go(hass)
    assert names(calls) == ["a"]


@pytest.mark.parametrize(
    ("nodes", "reason"),
    [
        ({"a": act("a")}, "no trigger"),
        ({"s": {**START, "next": "x"}}, '"x", which does not exist'),
        ({"s": {**START, "next": "s"}}, "a trigger can only start"),
        ({"s": {**START, "then": "a"}, "a": act("a")}, '"next", not "then"'),
        (
            {
                "s": {**START, "next": "c"},
                "c": {
                    "condition": "state",
                    "entity_id": "a.b",
                    "state": "on",
                    "next": "c",
                },
            },
            '"then", "else", not "next"',
        ),
        ({"s": {**START, "next": True}}, "must hold node ids"),
        ({True: START}, "choose another id"),
        ({"Bad id": START}, "lowercase"),
        ({"s": START, "a": {"choose": []}}, "connect separate nodes"),
        ({"s": START, "a": {"action": "nonsense"}}, 'Node "a"'),
        ({"s": {"trigger": "nonsense"}}, 'Node "s"'),
        ({"s": START, "a": {"wait_for_all": None, "x": 1}}, "unknown setting x"),
        ({"s": START, "a": {"repeat": {"while": 1}}}, 'Node "a"'),
        (
            {"s": START, "a": {"repeat": {"count": 1}, "next": "a"}},
            '"then", "else", not',
        ),
        ({"s": START, "a": {"stop": "x", "next": "a"}}, "nothing can come after"),
        ({"s": START, "a": {"delay": 1, "else": "a"}}, '"next", "on_error", not'),
        ({"s": START, "a": {"wait_template": "{{ 1 }}", "else": "a"}}, '"timeout"'),
    ],
)
async def test_invalid_flow_is_reported(
    hass: HomeAssistant, calls: list[ServiceCall], nodes: dict[str, Any], reason: str
):
    good = {
        "id": "good",
        "alias": "Good",
        "flow": {"start": {**START, "next": "a"}, "a": act("good")},
    }
    await load(hass, flow(nodes), good)
    issue = ir.async_get(hass).async_get_issue(DOMAIN, "invalid_flow_one")
    assert reason in issue.translation_placeholders["error"]
    await go(hass)
    assert names(calls) == ["good"]
    # Fixing it takes the issue away.
    await reload(hass, flow({"s": {**START, "next": "a"}, "a": act("a")}), good)
    assert ir.async_get(hass).async_get_issue(DOMAIN, "invalid_flow_one") is None
    assert hass.states.get("flow.flow_one").state == "on"


async def test_double_id(hass: HomeAssistant):
    nodes = {"start": START}
    await load(hass, flow(nodes), flow(nodes, alias="Other"))
    issue = ir.async_get(hass).async_get_issue(DOMAIN, "invalid_flow_one")
    assert "more than once" in issue.translation_placeholders["error"]


async def test_nothing_fires_before_start(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    hass.set_state(CoreState.not_running)
    nodes = {"start": {**START, "next": "a"}, "a": act("a")}
    await load(hass, flow(nodes))
    await go(hass)
    assert names(calls) == []
    assert hass.states.get("flow.flow_one").state == "on"
    await hass.async_start()
    await go(hass)
    assert names(calls) == ["a"]


async def test_unload_and_remove(
    hass: HomeAssistant, calls: list[ServiceCall], freezer: FrozenDateTimeFactory
):
    entry = await load(
        hass,
        flow(
            {
                "start": {**START, "next": "wait"},
                "wait": {"delay": 5, "next": "a"},
                "a": act("a"),
            }
        ),
    )
    await go(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)
    await go(hass)
    await later(hass, freezer, 6)
    assert names(calls) == []
    await hass.config_entries.async_remove(entry.entry_id)
    assert not [e for e in er.async_get(hass).entities.values() if e.platform == DOMAIN]


async def test_config_flow(hass: HomeAssistant):
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": "user"}
    )
    assert result["type"] == "form"
    with patch("custom_components.flow.manager.load_flows_file", return_value=[]):
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
        await hass.async_block_till_done()
    assert result["type"] == "create_entry"


async def test_file(hass: HomeAssistant, tmp_path: Path):
    assert flows_file.load_flows_file(str(tmp_path)) == []
    (tmp_path / "flows.yaml").write_text("- id: [")
    with pytest.raises(flow_config.FlowConfigError, match="file_unreadable"):
        flows_file.load_flows_file(str(tmp_path))
    (tmp_path / "flows.yaml").write_text("id: x")
    with pytest.raises(flow_config.FlowConfigError, match="file_not_a_list"):
        flows_file.load_flows_file(str(tmp_path))


async def test_examples_are_valid(
    hass: HomeAssistant, caplog: pytest.LogCaptureFixture
):
    assert await async_setup_component(hass, "homeassistant", {})
    examples = Path(__file__).parent.parent / "examples"
    for path in examples.glob("*.yaml"):
        for raw in yaml_util.load_yaml(str(path)):
            await flow_config.async_parse_flow(hass, raw)
    assert "no trigger leads to" not in caplog.text


def issue(hass: HomeAssistant, issue_id: str):
    """Return a repair issue."""
    return ir.async_get(hass).async_get_issue(DOMAIN, issue_id)


async def test_unreadable_file_at_start_can_be_reloaded(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    with patch(
        "custom_components.flow.manager.load_flows_file", side_effect=OSError("disk")
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
    assert "disk" in issue(hass, "not_loaded").translation_placeholders["error"]
    await reload(hass, flow({"start": {**START, "next": "a"}, "a": act("a")}))
    assert issue(hass, "not_loaded") is None
    await go(hass)
    assert names(calls) == ["a"]


async def test_bug_in_one_flow_leaves_the_others(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    good = {
        "id": "good",
        "alias": "Good",
        "flow": {"start": {**START, "next": "a"}, "a": act("good")},
    }
    real = flow_config.async_parse_flow

    async def parse(hass: HomeAssistant, raw: Any):
        if raw["id"] == "one":
            raise RuntimeError("bug")
        return await real(hass, raw)

    with patch("custom_components.flow.manager.async_parse_flow", parse):
        await load(hass, flow({"start": START}), good)
    assert issue(hass, "invalid_flow_one").translation_placeholders["error"] == "bug"
    await go(hass)
    assert names(calls) == ["good"]


async def test_flow_that_cannot_be_prepared_is_unavailable(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    broken = flow(
        {
            "start": {**START, "next": "c"},
            "c": {"condition": "state", "entity_id": "a.b", "state": "on"},
        }
    )
    good = {
        "id": "good",
        "alias": "Good",
        "flow": {"start": {**START, "next": "a"}, "a": act("good")},
    }
    with patch(
        "custom_components.flow.nodes.condition.async_from_config",
        side_effect=RuntimeError("bug"),
    ):
        await load(hass, broken, good)
    assert hass.states.get("flow.flow_one").state == "unavailable"
    await go(hass)
    assert names(calls) == ["good"]


@pytest.mark.parametrize("mode", ["single", "parallel", "restart", "queued"])
async def test_flow_that_triggers_itself_is_switched_off(
    hass: HomeAssistant, calls: list[ServiceCall], mode: str
):
    """Fires its own trigger, without end."""
    good = {
        "id": "good",
        "alias": "Good",
        "flow": {
            "start": {"trigger": "event", "event_type": "other", "next": "a"},
            "a": act("good"),
        },
    }
    nodes = {
        "start": {**START, "next": "again"},
        "again": {"event": "go", "next": "twice"},
        "twice": {"event": "go"},
    }
    await load(hass, flow(nodes, mode=mode), good)
    hass.bus.async_fire("go")
    for _ in range(3000):
        await asyncio.sleep(0)
        if hass.states.get("flow.flow_one").state == "off":
            break
    if mode == "single":
        # Rejected starts end this one by themselves.
        return
    await settle(hass)
    state = hass.states.get("flow.flow_one")
    assert state.state == "off"
    assert state.attributes["current"] == 0
    assert issue(hass, "runaway_flow_one")
    await go(hass, "other")
    assert names(calls) == ["good"]
    await hass.services.async_call(
        DOMAIN, "turn_on", {"entity_id": "flow.flow_one"}, blocking=True
    )
    assert issue(hass, "runaway_flow_one") is None


async def test_unexpected_error_in_a_node(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    async def bug(call: ServiceCall):
        raise ValueError("oops")

    hass.services.async_register("test", "bug", bug)
    await load(
        hass, flow({"start": {**START, "next": "a"}, "a": {"action": "test.bug"}})
    )
    await go(hass)
    assert "Unexpected error in flow 'Flow one'" in caplog.text
    state = hass.states.get("flow.flow_one")
    assert (state.state, state.attributes["current"]) == ("on", 0)


async def test_action_that_never_stops_does_not_block_reload(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    release = asyncio.Event()

    async def stubborn(call: ServiceCall):
        while not release.is_set():
            try:
                await release.wait()
            except asyncio.CancelledError:
                continue

    hass.services.async_register("test", "stubborn", stubborn)
    with (
        patch("custom_components.flow.engine.STOP_TIMEOUT", 0.05),
        patch("custom_components.flow.manager.load_flows_file") as load_file,
    ):
        load_file.return_value = [
            flow({"start": {**START, "next": "a"}, "a": {"action": "test.stubborn"}})
        ]
        entry = MockConfigEntry(domain=DOMAIN)
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        hass.bus.async_fire("go")
        for _ in range(20):
            await asyncio.sleep(0)
        load_file.return_value = [
            flow({"start": {**START, "next": "a"}, "a": act("new")})
        ]
        async with asyncio.timeout(3):
            await hass.services.async_call(DOMAIN, "reload", blocking=True)
        hass.bus.async_fire("go")
        for _ in range(80):
            await asyncio.sleep(0)
        assert names(calls) == ["new"]
        release.set()
        await hass.async_block_till_done()


async def test_restart_loop_leaves_flows_out(
    hass: HomeAssistant, hass_storage: dict[str, Any], calls: list[ServiceCall]
):
    hass_storage["flow.starts"] = {
        "version": 1,
        "key": "flow.starts",
        "data": {"count": 3},
    }
    hass.set_state(CoreState.not_running)
    one = flow({"start": {**START, "next": "a"}, "a": act("a")})
    await load(hass, one)
    await hass.async_start()
    await go(hass)
    assert names(calls) == []
    assert issue(hass, "safe_start")
    await reload(hass, one)
    assert issue(hass, "safe_start") is None
    await go(hass)
    assert names(calls) == ["a"]


async def test_stable_start_is_forgotten(
    hass: HomeAssistant, hass_storage: dict[str, Any], freezer: FrozenDateTimeFactory
):
    hass.set_state(CoreState.not_running)
    await load(hass, flow({"start": START}))
    assert hass_storage["flow.starts"]["data"]["count"] == 1
    await hass.async_start()
    await later(hass, freezer, 121)
    assert hass_storage["flow.starts"]["data"]["count"] == 0


async def test_loop_that_keeps_splitting_is_stopped(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "a"},
                "a": act("a", next=["a", "b"]),
                "b": act("b", next="a"),
            },
            max_steps=100000,
        ),
    )
    await go(hass)
    assert caplog.text.count("more than 100 paths") == 1
    assert len(calls) < 1000
    assert hass.states.get("flow.flow_one").attributes["current"] == 0


GATE = {
    "start": {**START, "next": "gate"},
    "gate": {
        "condition": "state",
        "entity_id": "switch.x",
        "state": "on",
        "then": "wait",
    },
    "wait": {"delay": 5, "next": "a"},
    "a": act("a"),
}


@pytest.mark.parametrize("mode", ["restart", "single"])
async def test_refused_trigger_leaves_the_run_alone(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    mode: str,
    caplog: pytest.LogCaptureFixture,
):
    events = async_capture_events(hass, EVENT_FLOW_TRIGGERED)
    hass.states.async_set("switch.x", "on")
    await load(hass, flow(GATE, mode=mode))
    await go(hass)
    hass.states.async_set("switch.x", "off")
    await go(hass)
    assert len(events) == 1
    assert "already running" not in caplog.text
    await later(hass, freezer, 6)
    assert names(calls) == ["a"]


async def test_many_refusals_are_not_a_runaway(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    hass.states.async_set("switch.x", "off")
    await load(hass, flow(GATE))
    for _ in range(150):
        hass.bus.async_fire("go")
    await settle(hass)
    assert hass.states.get("flow.flow_one").state == "on"


async def test_loop_of_only_conditions(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    hass.states.async_set("switch.x", "on")
    gate = {**GATE["gate"], "then": "gate"}
    await load(hass, flow({"start": GATE["start"], "gate": gate}))
    await go(hass)
    assert "loop of only conditions" in caplog.text


async def test_repeat(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "times"},
                "times": {"repeat": {"count": 2}, "then": "each", "else": "end"},
                "each": {
                    "repeat": {"for_each": ["x", "y"]},
                    "then": "a",
                    "else": "times",
                },
                "a": act("{{ repeat.item }}{{ repeat.last }}", next="each"),
                "end": act("{{ repeat is defined }}"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["xFalse", "yTrue", "xFalse", "yTrue", False]


async def test_leaving_a_loop_halfway_starts_it_again(
    hass: HomeAssistant, calls: list[ServiceCall]
):
    """The outer loop comes back to the inner one, which starts from one."""
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "outer"},
                "outer": {"repeat": {"count": 2}, "then": "inner"},
                "inner": {"repeat": {"count": 3}, "then": "a", "else": "never"},
                "a": act("{{ repeat.index }}", next="enough"),
                "enough": {
                    "condition": "template",
                    "value_template": "{{ repeat.index == 2 }}",
                    "then": "outer",
                    "else": "inner",
                },
                "never": act("never"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == [1, 2, 1, 2]


@pytest.mark.parametrize(
    ("repeat", "error"),
    [
        ({"count": "{{ 'x' }}"}, "invalid literal"),
        ({"for_each": "{{ 5 }}"}, "must be a list"),
    ],
)
async def test_repeat_that_cannot_count(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    caplog: pytest.LogCaptureFixture,
    repeat: Any,
    error: Any,
):
    nodes = {"start": {**START, "next": "r"}, "r": {"repeat": repeat}}
    await load(hass, flow(nodes))
    await go(hass)
    assert error in caplog.text


async def test_repeat_that_is_disabled(hass: HomeAssistant, calls: list[ServiceCall]):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "r"},
                "r": {"repeat": None, "enabled": False, "then": "a", "else": "b"},
                "a": act("a"),
                "b": act("b"),
            }
        ),
    )
    await go(hass)
    assert names(calls) == ["b"]


@pytest.mark.parametrize("error", [HomeAssistantError("bad"), ValueError("bad")])
async def test_on_error(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    error: Any,
    caplog: pytest.LogCaptureFixture,
):
    async def boom(call: ServiceCall):
        raise error

    hass.services.async_register("test", "boom", boom)
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": ["bad", "missing", "vars"]},
                "bad": {"action": "test.boom", "next": "never", "on_error": "a"},
                "missing": {"action": "test.nope", "on_error": "b"},
                "vars": {"variables": {"n": "{{ 1 / 0 }}"}, "on_error": "c"},
                "never": act("never"),
                "a": act("a"),
                "b": act("b"),
                "c": act("c"),
            }
        ),
    )
    await go(hass)
    assert sorted(names(calls)) == ["a", "b", "c"]
    assert "node 'bad' failed: bad" in caplog.text


async def test_variables_that_fail_stop_the_flow(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    nodes = {
        "start": {**START, "next": "vars"},
        "vars": {"variables": {"n": "{{ 1 / 0 }}"}, "next": "a"},
        "a": act("a"),
    }
    await load(hass, flow(nodes))
    await go(hass)
    assert names(calls) == []
    assert 'Node "vars" failed' in caplog.text


@pytest.mark.parametrize(("in_time", "expected"), [(True, "in time"), (False, "late")])
async def test_else_of_a_wait(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    freezer: FrozenDateTimeFactory,
    in_time: bool,
    expected: Any,
):
    await load(
        hass,
        flow(
            {
                "start": {**START, "next": "wait"},
                "wait": {
                    "wait_for_trigger": {"trigger": "event", "event_type": "now"},
                    "timeout": 5,
                    "next": "a",
                    "else": "b",
                },
                "a": act("in time"),
                "b": act("late"),
            }
        ),
    )
    await go(hass)
    if in_time:
        await go(hass, "now")
    await later(hass, freezer, 6)
    assert names(calls) == [expected]


async def test_initial_state(hass: HomeAssistant, calls: list[ServiceCall]):
    nodes = {"start": {**START, "next": "a"}, "a": act("a")}
    await load(hass, flow(nodes, initial_state=False))
    assert hass.states.get("flow.flow_one").state == "off"


@pytest.mark.parametrize(
    ("level", "found"), [("silent", False), ("error", True), (None, True)]
)
async def test_max_exceeded(
    hass: HomeAssistant,
    calls: list[ServiceCall],
    caplog: pytest.LogCaptureFixture,
    level: str | None,
    found: bool,
):
    extra = {"max_exceeded": level} if level else {}
    nodes = {"start": {**START, "next": "a"}, "a": {"delay": 5}}
    await load(hass, flow(nodes, **extra))
    await go(hass)
    await go(hass)
    loud = [item.message for item in caplog.records if item.levelno > logging.DEBUG]
    assert any("already running" in message for message in loud) is found
    if level == "error":
        assert any(record.levelname == "ERROR" for record in caplog.records)


async def test_trigger_variables_that_fail(
    hass: HomeAssistant, calls: list[ServiceCall], caplog: pytest.LogCaptureFixture
):
    nodes = {"start": {**START, "next": "a"}, "a": act("a")}
    await load(hass, flow(nodes, trigger_variables={"n": "{{ 1 / 0 }}"}))
    await go(hass)
    assert "triggers do not work" in caplog.text
    await hass.services.async_call(
        DOMAIN, "trigger", {"entity_id": "flow.flow_one"}, blocking=True
    )
    await settle(hass)
    assert names(calls) == []
