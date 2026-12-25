"""`sequence`: steps that belong together."""

from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_sequence(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the steps one after the other."""
    return converter.sequence(step["sequence"], ends)
