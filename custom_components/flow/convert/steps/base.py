"""What a keyword looks like for the converter."""

from __future__ import annotations

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from ..common import ConvertError
from ..graph import End

if TYPE_CHECKING:
    from ..converter import Converter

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
            raise ConvertError(f"'continue_on_error' on '{keyword}'")
        return convert(converter, step, ends)

    return convert_block
