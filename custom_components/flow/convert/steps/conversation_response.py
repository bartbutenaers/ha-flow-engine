"""`set_conversation_response`: what a voice assistant answers."""

from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import ConvertError
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_conversation_response(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Refuse it, because a flow cannot answer yet."""
    raise ConvertError("convert_conversation")
