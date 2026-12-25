"""`if`, with `then` and `else`."""

from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import as_list
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_if(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the conditions, with steps on both sides."""
    yes, no = converter.conditions(as_list(step["if"]), ends)
    done = converter.sequence(step.get("then"), yes)
    return done + converter.sequence(step.get("else"), no)
