"""Run classic automations in both engines, and compare what they do."""

import asyncio
from copy import deepcopy
from datetime import timedelta
from pathlib import Path
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
from homeassistant.util import yaml as yaml_util
import pytest
from pytest_homeassistant_custom_component.common import async_fire_time_changed
from test_flow import load

from custom_components.flow.config import async_parse_flow
from custom_components.flow.convert import ConvertError, convert_automation

CASES = yaml_util.load_yaml(str(Path(__file__).parent / "classic.yaml"))


async def _play(hass: HomeAssistant, freezer: FrozenDateTimeFactory, script: Any):
    """Play the events of a test, and return what was done."""
    done = []

    async def mark(call: ServiceCall):
        done.append((call.service, dict(call.data)))
        for entity_id, state in (call.data.get("set") or {}).items():
            hass.states.async_set(entity_id, state)
        if call.service == "boom":
            raise HomeAssistantError("boom")
        if call.service == "answer":
            return {"value": 7}
        return None

    for service in ("mark", "boom"):
        hass.services.async_register("test", service, mark)
    hass.services.async_register("test", "answer", mark, supports_response="optional")
    for entity_id, state in {
        "input.a": "on",
        "input.b": "off",
        "sensor.n": "5",
    }.items():
        hass.states.async_set(entity_id, state)

    async def start():
        for step in script:
            if "event" in step:
                hass.bus.async_fire(step["event"], step.get("data"))
            elif "wait" in step:
                freezer.tick(timedelta(seconds=step["wait"]))
                async_fire_time_changed(hass)
            else:
                hass.states.async_set(*step["state"])
            # Not async_block_till_done: a classic delay would never let it go.
            for _ in range(200):
                await asyncio.sleep(0)
        return done

    return start


@pytest.mark.parametrize("engine", ["classic", "flow"])
@pytest.mark.parametrize("case", CASES, ids=lambda case: case["name"])
async def test_both_engines_do_the_same(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, case: Any, engine: str
):
    start = await _play(hass, freezer, case["play"])
    automation = {"id": "one", "alias": "One", **deepcopy(case["automation"])}
    if engine == "classic":
        assert await async_setup_component(
            hass, "automation", {"automation": automation}
        )
        assert hass.states.get("automation.one").state == "on"
    else:
        await load(hass, convert_automation(automation))
        assert hass.states.get("flow.one"), case["name"]
    await hass.async_block_till_done()
    done = await start()
    marks = [
        name if service == "mark" else f"{service}:{name}"
        for service, name in ((service, data.get("name")) for service, data in done)
    ]
    if case.get("any_order"):
        assert sorted(map(str, marks)) == sorted(map(str, case["done"]))
    else:
        assert marks == case["done"]


@pytest.mark.parametrize(
    ("automation", "reason"),
    [
        ({"use_blueprint": {"path": "x"}}, "convert_blueprint"),
        ({"triggers": [], "actions": []}, "convert_no_trigger"),
        ({"triggers": {"trigger": "event"}, "surprise": 1}, "convert_unknown"),
        (
            {
                "triggers": {"trigger": "event"},
                "actions": [{"set_conversation_response": "x"}],
            },
            "convert_conversation",
        ),
        (
            {
                "triggers": {"trigger": "event"},
                "actions": [{"delay": 1, "enabled": "{{ true }}"}],
            },
            "convert_enabled",
        ),
        (
            {
                "triggers": {"trigger": "event"},
                "actions": [{"if": "{{ 1 }}", "then": [], "continue_on_error": True}],
            },
            "convert_continue_on_error",
        ),
        (
            {
                "triggers": {"trigger": "event"},
                "actions": [{"stop": "x", "response_variable": "y"}],
            },
            "convert_stop",
        ),
        (
            {
                "triggers": {"trigger": "event"},
                "actions": [{"repeat": {"while": [], "sequence": []}}],
            },
            "convert_while",
        ),
    ],
)
def test_what_cannot_be_converted_is_refused(automation: dict[str, Any], reason: str):
    with pytest.raises(ConvertError) as raised:
        convert_automation(automation)
    assert raised.value.translation_key == reason


async def test_result_reads_well(hass: HomeAssistant):
    """Names come from what a node does, and settings stay as they were."""
    automation = {
        "id": "123",
        "alias": "Licht aan",
        "mode": "restart",
        "trigger": [
            {"platform": "state", "entity_id": "binary_sensor.hal", "to": "on"}
        ],
        "condition": [
            {"condition": "numeric_state", "entity_id": "sensor.lux", "below": 30}
        ],
        "action": [
            {"service": "light.turn_on", "target": {"entity_id": "light.hal"}},
            {"parallel": [{"delay": 5}, {"action": "light.turn_off", "alias": "Uit"}]},
        ],
    }
    before = deepcopy(automation)
    result = convert_automation(automation)
    assert automation == before
    assert result == {
        "id": "123",
        "alias": "Licht aan",
        "mode": "restart",
        "flow": {
            "state_hal": {
                "trigger": "state",
                "entity_id": "binary_sensor.hal",
                "to": "on",
                "next": "numeric_state_lux",
            },
            "numeric_state_lux": {
                "condition": "numeric_state",
                "entity_id": "sensor.lux",
                "below": 30,
                "then": "turn_on_hal",
            },
            "turn_on_hal": {
                "action": "light.turn_on",
                "target": {"entity_id": "light.hal"},
                "next": ["delay", "uit"],
            },
            "delay": {"delay": 5},
            "uit": {"action": "light.turn_off", "alias": "Uit"},
        },
    }
    await async_parse_flow(hass, result)
