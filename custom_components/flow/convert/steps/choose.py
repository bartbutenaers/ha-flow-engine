"""`choose`: the first option that fits."""

from collections.abc import Mapping
from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import as_list
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_choose(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Check the options one after the other. `else` leads to the next option."""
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
