"""What can go wrong with a flow.

The texts are in `translations/`, so everybody reads them in their own language.
"""

from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.translation import async_get_cached_translations

from .const import DOMAIN


class FlowEngineError(HomeAssistantError):
    """An error with a text under `exceptions` in the translations."""

    def __init__(self, key: str, /, **placeholders: object) -> None:
        """Initialize the error."""
        super().__init__(
            translation_domain=DOMAIN,
            translation_key=key,
            translation_placeholders={k: str(v) for k, v in placeholders.items()},
        )


class FlowConfigError(FlowEngineError):
    """A flow, or the file it is in, is not valid."""


class FlowEditError(FlowEngineError):
    """A change cannot be saved."""


class FlowError(FlowEngineError):
    """A run cannot go on."""


class StopRun(Exception):
    """The whole run ends, without a problem."""


def describe(err: Exception) -> dict[str, Any]:
    """Return an error for the panel, which translates it when it can."""
    return {
        # Some have no text of their own, such as a timeout.
        "message": str(err) or type(err).__name__,
        "translation_domain": getattr(err, "translation_domain", None),
        "translation_key": getattr(err, "translation_key", None),
        "translation_placeholders": getattr(err, "translation_placeholders", None),
    }


@callback
def async_localize(hass: HomeAssistant, err: Exception) -> str:
    """Return the text in the language of the system, for Repairs."""
    info = describe(err)
    domain, key = info["translation_domain"], info["translation_key"]
    if domain and key:
        texts = async_get_cached_translations(
            hass, hass.config.language, "exceptions", domain
        )
        if text := texts.get(f"component.{domain}.exceptions.{key}.message"):
            for name, value in (info["translation_placeholders"] or {}).items():
                text = text.replace(f"{{{name}}}", str(value))
            return text
    return str(info["message"])
