"""`repeat`: a loop, which is a connection back."""

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from custom_components.flow.const import CONF_ELSE, CONF_THEN
from custom_components.flow.convert.common import ConvertError, as_list
from custom_components.flow.convert.graph import End

if TYPE_CHECKING:
    from custom_components.flow.convert.converter import Converter

type _Loop = Callable[[Converter, dict[str, Any], dict[str, Any], list[End]], list[End]]


def convert_repeat(
    converter: Converter, step: dict[str, Any], ends: list[End]
) -> list[End]:
    """Add a loop."""
    converter.repeats = True
    repeat = step["repeat"]
    name = {"alias": step["alias"]} if step.get("alias") else {}
    convert = next((loop for key, loop in _LOOPS.items() if key in repeat), None)
    if convert is None:
        raise ConvertError("convert_repeat")
    return convert(converter, repeat, name, ends)


def _counted(key: str) -> _Loop:
    """Return the converter for a loop that knows how often."""

    def convert(
        converter: Converter,
        repeat: dict[str, Any],
        name: dict[str, Any],
        ends: list[End],
    ) -> list[End]:
        head = _add_counter(converter, {key: repeat[key]}, name, ends)
        again = converter.sequence(repeat.get("sequence"), [(head, CONF_THEN)])
        converter.graph.tie(again, head)
        return [(head, CONF_ELSE)]

    return convert


def _convert_while(
    converter: Converter,
    repeat: dict[str, Any],
    name: dict[str, Any],
    ends: list[End],
) -> list[End]:
    """Check first, then do the steps."""
    conditions = as_list(repeat["while"])
    if not conditions:
        raise ConvertError("convert_while")
    # Only count when something looks at it, or has a count of its own.
    if "repeat" in str(repeat):
        head = _add_counter(converter, None, name, ends)
        yes, no = converter.conditions(conditions, [(head, CONF_THEN)])
    else:
        before = len(converter.graph.nodes)
        yes, no = converter.conditions(conditions, ends)
        head = list(converter.graph.nodes)[before]
    converter.graph.tie(converter.sequence(repeat.get("sequence"), yes), head)
    return no


def _convert_until(
    converter: Converter,
    repeat: dict[str, Any],
    name: dict[str, Any],
    ends: list[End],
) -> list[End]:
    """Do the steps first, then check."""
    until = [
        item
        for item in as_list(repeat["until"])
        if isinstance(item, str) or item.get("enabled") is not False
    ]
    head = _add_counter(converter, None, name, ends)
    ends = converter.sequence(repeat.get("sequence"), [(head, CONF_THEN)])
    if not until:
        return ends
    # Turned around: a condition that cannot be checked says no, and that has to
    # end the loop here instead of keeping it going forever.
    again, done = converter.conditions(
        [{"alias": "Not done yet", "not": [{"and": until}]}], ends
    )
    converter.graph.tie(again, head)
    return done


def _add_counter(
    converter: Converter,
    times: dict[str, Any] | None,
    name: dict[str, Any],
    ends: list[End],
) -> str:
    """Add the node where the loop starts. Returns its id."""
    config = {**name, "repeat": times}
    ((head, _),) = converter.graph.add("repeat", config, ends)
    return head


_LOOPS: dict[str, _Loop] = {
    "count": _counted("count"),
    "for_each": _counted("for_each"),
    "while": _convert_while,
    "until": _convert_until,
}
