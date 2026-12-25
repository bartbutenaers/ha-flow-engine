"""`set_conversation_response`: what a voice assistant answers."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from ..common import ConvertError
from ..graph import End

if TYPE_CHECKING:
    from ..converter import Converter


def convert_conversation_response(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Refuse it, because a flow cannot answer yet."""
    raise ConvertError("'set_conversation_response'")
