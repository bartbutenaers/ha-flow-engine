"""Every other step, such as an action or a delay."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from ..common import name_of, renamed
from ..graph import End

# To give a node a name, when the step has no action.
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
    from ..converter import Converter


def convert_other(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Copy the step as it is."""
    config = renamed(step, "service", "action")
    kind = config.get("action") or next((key for key in _NAMES if key in config), None)
    return converter.graph.add(name_of(str(kind or "action"), config), config, ends)
