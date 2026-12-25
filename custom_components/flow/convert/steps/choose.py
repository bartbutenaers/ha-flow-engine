"""`choose`: the first option that fits."""

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING, Any

from ..common import as_list
from ..graph import End

if TYPE_CHECKING:
    from ..converter import Converter


def convert_choose(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Try every option when the one before it says no."""
    done: list[End] = []
    for option in as_list(step["choose"]):
        conditions = as_list(option.get("conditions"))
        # Keep the name that somebody gave this option.
        if len(conditions) == 1 and option.get("alias"):
            only = conditions[0]
            if isinstance(only, Mapping):
                conditions = [{"alias": option["alias"], **only}]
        yes, ends = converter.conditions(conditions, ends)
        done += converter.sequence(option.get("sequence"), yes)
    return done + converter.sequence(step.get("default"), ends)
