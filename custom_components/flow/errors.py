"""The errors that a flow can give.

Every error has a key. The text for it is in `translations/`, so everybody reads it in
their own language.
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
    """A flow has a mistake, or flows.yaml cannot be read. Shown under Repairs."""


class FlowEditError(FlowEngineError):
    """A change from the panel cannot be saved. The panel shows why."""


class FlowError(FlowEngineError):
    """A run has to stop because something failed, such as an action."""


class StopRun(Exception):
    """Ends the whole run on purpose, such as at a `stop` node.

    An exception, because that also stops the paths that are busy somewhere else.
    """


def describe(err: Exception) -> dict[str, Any]:
    """Return an error in the form that the panel gets.

    It has the key and not only the text, because the person who looks can have another
    language than the system.
    """
    return {
        # Some have no text of their own, such as a timeout.
        "message": str(err) or type(err).__name__,
        "translation_domain": getattr(err, "translation_domain", None),
        "translation_key": getattr(err, "translation_key", None),
        "translation_placeholders": getattr(err, "translation_placeholders", None),
    }


@callback
def async_localize(hass: HomeAssistant, err: Exception) -> str:
    """Return the text of an error in the language of the system.

    For Repairs. There our error is a part of another text, and Home Assistant only
    accepts a finished text for that.
    """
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
