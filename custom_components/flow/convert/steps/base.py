"""What every file in this folder has: a function that converts one step."""

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import ConvertError
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter

# Gets the converter, the step, and the loose ends before it. Adds the nodes for the
# step, and returns the loose ends after it.
type StepConverter = Callable[[Converter, dict[str, Any], list[End]], list[End]]


def block(keyword: str, convert: StepConverter) -> StepConverter:
    """Add to a converter what is the same for all steps with other steps inside.

    That is skipping a disabled one, and refusing `continue_on_error`.
    """

    def convert_block(
        converter: Converter, step: dict[str, Any], ends: list[End]
    ) -> list[End]:
        if step.get("enabled") is False:
            return ends
        # This catches the errors of all steps inside. In a flow those are separate
        # nodes, and every node only catches its own errors.
        if step.get("continue_on_error"):
            raise ConvertError("convert_continue_on_error", key=keyword)
        return convert(converter, step, ends)

    return convert_block
