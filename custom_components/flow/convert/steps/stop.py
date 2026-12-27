"""`stop`: the end of the whole run."""

from typing import TYPE_CHECKING, Any

from custom_components.flow.convert.common import ConvertError
from custom_components.flow.convert.graph import End

_SETTINGS = ("alias", "stop", "error")

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter


def convert_stop(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add the node. It has no loose end, because nothing comes after it."""
    if "response_variable" in step:
        raise ConvertError("convert_stop")
    if step.get("enabled") is False:
        return ends
    config = {key: step[key] for key in _SETTINGS if key in step}
    converter.graph.add("stop", config, ends)
    return []
