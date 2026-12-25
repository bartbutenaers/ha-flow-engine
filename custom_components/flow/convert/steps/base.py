"""What a keyword looks like for the converter."""

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import ConvertError
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter

# Adds one step behind the loose ends, and returns the new loose ends.
type StepConverter = Callable[[Converter, dict[str, Any], list[End]], list[End]]


def block(keyword: str, convert: StepConverter) -> StepConverter:
    """Return a converter for a step that has other steps inside."""

    def convert_block(
        converter: Converter, step: dict[str, Any], ends: list[End]
    ) -> list[End]:
        if step.get("enabled") is False:
            return ends
        # One node cannot catch the errors of everything inside.
        if step.get("continue_on_error"):
            raise ConvertError("convert_continue_on_error", key=keyword)
        return convert(converter, step, ends)

    return convert_block
