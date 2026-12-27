"""`parallel`: paths side by side."""

from typing import TYPE_CHECKING, Any

from custom_components.flow.const import CONF_WAIT_FOR_ALL
from custom_components.flow.convert.common import as_list
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_parallel(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the paths, and a `wait_for_all` node, because `parallel` waits for all."""
    branches = as_list(step["parallel"])
    if len(branches) < 2:
        return converter.sequence(branches, ends)
    done: list[End] = []
    for branch in branches:
        done += converter.sequence(branch, ends)
    return converter.graph.add("wait_for_all", {CONF_WAIT_FOR_ALL: None}, done)
