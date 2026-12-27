"""Tests for the messages that help to find out what a flow did."""

import logging

from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.logger.helpers import get_integration_loggers
from homeassistant.core import HomeAssistant, ServiceCall
import pytest
from test_flow import START, calls, flow, go, later, load  # noqa: F401

from custom_components.flow.const import DOMAIN, LOGGER

FLOW = {
    "start": {**START, "next": "gate"},
    "gate": {
        "condition": "state",
        "entity_id": "switch.x",
        "state": "on",
        "then": "wait",
    },
    "wait": {"delay": 5, "next": "last"},
    "last": {"action": "test.mark", "data": {"password": "very secret"}},
}


@pytest.fixture(autouse=True)
def debug(caplog: pytest.LogCaptureFixture):
    """Do what the debug button of the integration does."""
    caplog.set_level(logging.DEBUG, LOGGER.name)


async def test_the_button_of_home_assistant_is_for_our_messages(hass: HomeAssistant):
    assert LOGGER.name in await get_integration_loggers(hass, DOMAIN)


async def test_the_way_of_a_run(
    hass: HomeAssistant,
    calls: list[ServiceCall],  # noqa: F811
    freezer: FrozenDateTimeFactory,
    caplog: pytest.LogCaptureFixture,
):
    hass.states.async_set("switch.x", "on")
    await load(hass, flow(FLOW))
    assert "new or changed are ['one']" in caplog.text
    assert "'Flow one' listens to its triggers" in caplog.text
    await go(hass)
    await later(hass, freezer, 6)
    text = caplog.text
    order = [
        "trigger 'start' fired, by event 'go'",
        "'gate' is done, by 'then' to ['wait']",
        "starts, mode single, now 1 runs",
        "'wait' is done, by 'next' to ['last']",
        "'last' is done, by 'next' to []",
        "ends, done",
    ]
    found = [text.index(message) for message in order]
    assert found == sorted(found)
    # People send their log to others.
    assert "very secret" not in text


async def test_why_nothing_happens(
    hass: HomeAssistant,
    calls: list[ServiceCall],  # noqa: F811
    caplog: pytest.LogCaptureFixture,
):
    await load(hass, flow(FLOW, max_exceeded="silent"))
    hass.states.async_set("switch.x", "off")
    await go(hass)
    assert "nothing to run" in caplog.text
    hass.states.async_set("switch.x", "on")
    await go(hass)
    await go(hass)
    # Silent in the normal log, but not for who asks.
    refused = [item for item in caplog.records if "already running" in item.message]
    assert [item.levelno for item in refused] == [logging.DEBUG]
