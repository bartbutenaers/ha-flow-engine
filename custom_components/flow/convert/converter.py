"""Walks through an automation, and hands every step to the file for its keyword."""

from collections.abc import Mapping
from typing import Any

from homeassistant.helpers.template import is_template_string

from custom_components.flow.const import CONF_ELSE, CONF_THEN

from .common import ConvertError, as_list, check_enabled, name_of, renamed
from .graph import End, Graph
from .steps import STEPS, convert_other

# These can be written without the word `condition`, such as `or: [...]`.
_GROUPS = ("and", "or", "not")


class Converter:
    """Converts one automation. Keeps the flow that it is becoming in `graph`.

    The files in `steps/` get this too, because a step such as `if` has other steps
    inside, that have to be converted in the same way.
    """

    def __init__(self) -> None:
        """Initialize the converter."""
        self.graph = Graph()
        # Becomes True when there is a loop, because then the flow needs a higher limit.
        self.repeats = False

    def triggers(self, config: Mapping[str, Any]) -> list[End]:
        """Add the triggers. Returns their loose ends, where the first step comes."""
        flat: list[dict[str, Any]] = []
        for trigger in as_list(config.get("triggers")):
            # A trigger can be a list of others, which means the same as one long list.
            nested = isinstance(trigger, Mapping) and trigger.get("triggers")
            flat.extend(as_list(nested) if nested else [trigger])
        if not flat:
            raise ConvertError("convert_no_trigger")

        # `trigger.id` tells which trigger fired. Without an id of its own that is a
        # number in an automation, but the name of the node in a flow. So write the
        # number down, but only when something uses it, to keep the flow easy to read.
        rest = {k: v for k, v in config.items() if not k.startswith("trigger")}
        used = "trigger" in str(rest)
        ends: list[End] = []
        for index, trigger in enumerate(flat):
            settings = renamed(trigger, "platform", "trigger")
            if used:
                settings.setdefault("id", str(index))
            kind = str(settings.get("trigger", "trigger"))
            ends += self.graph.add(name_of(kind, settings), settings, [])
        return ends

    def conditions(
        self, conditions: list[Any], ends: list[End]
    ) -> tuple[list[End], list[End]]:
        """Add conditions that all have to be met, one after the other.

        Returns the loose ends for when they are all met, and for when one is not.
        """
        no: list[End] = []
        for condition in conditions:
            ends, refused = self._condition(condition, ends)
            no += refused
        return ends, no

    def _condition(
        self, condition: Any, ends: list[End]
    ) -> tuple[list[End], list[End]]:
        """Add one condition. Returns the loose ends for yes and for no."""
        # Written as only a template, without the word `condition`.
        if isinstance(condition, str):
            condition = {"condition": "template", "value_template": condition}
        if is_template_string(str(template := condition.get("condition"))):
            condition = {
                **condition,
                "condition": "template",
                "value_template": template,
            }
        kind = condition.get("condition") or next(
            (key for key in _GROUPS if key in condition), "condition"
        )
        check_enabled(condition)
        name = name_of(str(kind), condition)
        ((node_id, _),) = self.graph.add(name, condition, ends)
        return [(node_id, CONF_THEN)], [(node_id, CONF_ELSE)]

    def sequence(self, steps: Any, ends: list[End]) -> list[End]:
        """Add steps. Returns the loose ends at the end of the sequence.

        A condition between the steps that says no ends only this sequence, so
        that end comes out here too.
        """
        left: list[End] = []
        for step in _flat(steps):
            if _is_condition(step):
                ends, refused = self._condition(step, ends)
                left += refused
            else:
                check_enabled(step)
                convert = next(
                    (convert for key, convert in STEPS.items() if key in step),
                    convert_other,
                )
                ends = convert(self, step, ends)
        return ends + left


def _is_condition(step: Any) -> bool:
    """Return if a step is a condition."""
    if isinstance(step, str) or "condition" in step:
        return True
    return any(key in step for key in _GROUPS)


def _flat(value: Any) -> list[Any]:
    """Return all steps as one list. Home Assistant also allows lists inside a list."""
    steps: list[Any] = []
    for step in as_list(value):
        steps.extend(_flat(step) if isinstance(step, list) else [step])
    return steps
