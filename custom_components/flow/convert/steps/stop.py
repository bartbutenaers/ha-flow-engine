"""`stop`: the end of the whole run."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from ..common import ConvertError
from ..graph import End

_SETTINGS = ("alias", "stop", "error")

if TYPE_CHECKING:
    from ..converter import Converter


def convert_stop(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the end. Nothing can come after it."""
    if "response_variable" in step:
        raise ConvertError("'stop' with a 'response_variable'")
    if step.get("enabled") is False:
        return ends
    config = {key: step[key] for key in _SETTINGS if key in step}
    converter.graph.add("stop", config, ends)
    return []
