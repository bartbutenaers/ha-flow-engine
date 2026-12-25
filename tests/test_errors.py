"""Every error has a text, in every language."""

import json
from pathlib import Path
import re

from homeassistant.core import HomeAssistant
from homeassistant.helpers.translation import async_load_integrations
import pytest
from test_flow import load

from custom_components.flow.const import DOMAIN
from custom_components.flow.errors import FlowConfigError, async_localize, describe

FOLDER = Path(__file__).parent.parent / "custom_components" / "flow"
TEXTS = {
    file.stem: json.loads(file.read_text())["exceptions"]
    for file in (FOLDER / "translations").glob("*.json")
}


def test_every_key_that_is_used_has_a_text():
    code = "\n".join(file.read_text() for file in FOLDER.rglob("*.py"))
    used = set(
        re.findall(
            r'(?:Error\(|translation_domain=DOMAIN,\s*translation_key=)\s*"(\w+)"', code
        )
    )
    assert used == set(TEXTS["en"])


@pytest.mark.parametrize("language", sorted(set(TEXTS) - {"en"}))
def test_languages_say_the_same(language: str):
    def values(texts: dict[str, dict[str, str]]):
        return {
            key: set(re.findall(r"{\w+}", text["message"]))
            for key, text in texts.items()
        }

    assert values(TEXTS[language]) == values(TEXTS["en"])


async def test_repairs_uses_the_language_of_the_system(hass: HomeAssistant):
    hass.config.language = "nl"
    await load(hass)
    await async_load_integrations(hass, {DOMAIN})
    err = FlowConfigError("unknown_flow", flow="x{y}")
    # The log is always in English.
    assert str(err) == 'There is no flow "x{y}"'
    assert async_localize(hass, err) == 'Er is geen flow "x{y}"'


async def test_errors_of_others(hass: HomeAssistant):
    """Without a translation, there is still something to read."""
    assert async_localize(hass, ValueError("odd")) == "odd"
    assert describe(TimeoutError())["message"] == "TimeoutError"
    assert async_localize(hass, FlowConfigError("not_there")) == "not_there"
