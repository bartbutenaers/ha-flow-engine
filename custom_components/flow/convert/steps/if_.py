"""`if`, with `then` and `else`."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from ..common import as_list
from ..graph import End

if TYPE_CHECKING:
    from ..converter import Converter


def convert_if(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the conditions, with steps on both sides."""
    yes, no = converter.conditions(as_list(step["if"]), ends)
    done = converter.sequence(step.get("then"), yes)
    return done + converter.sequence(step.get("else"), no)
