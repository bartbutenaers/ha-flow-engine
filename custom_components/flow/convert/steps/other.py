"""Every other step, such as an action or a delay."""

from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import name_of, renamed
from custom_components.flow.convert.graph import End

# A step with an action gets its name from that. The others from one of these keys.
_NAMES = (
    "delay",
    "wait_template",
    "wait_for_trigger",
    "event",
    "scene",
    "variables",
    "type",
)

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_other(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Copy the step as it is."""
    config = renamed(step, "service", "action")
    kind = config.get("action") or next((key for key in _NAMES if key in config), None)
    return converter.graph.add(name_of(str(kind or "action"), config), config, ends)
