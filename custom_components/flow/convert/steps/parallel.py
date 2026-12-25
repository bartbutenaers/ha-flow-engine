"""`parallel`: paths side by side."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from ...const import CONF_WAIT_FOR_ALL
from ..common import as_list
from ..graph import End

if TYPE_CHECKING:
    from ..converter import Converter


def convert_parallel(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the paths, and a node where they come together."""
    branches = as_list(step["parallel"])
    if len(branches) < 2:
        return converter.sequence(branches, ends)
    done: list[End] = []
    for branch in branches:
        done += converter.sequence(branch, ends)
    return converter.graph.add("wait_for_all", {CONF_WAIT_FOR_ALL: None}, done)
