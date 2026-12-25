"""Turn a classic automation into a flow.

A classic automation is a tree: lists of steps, with lists inside. Here it becomes a
graph. The converter walks through the steps and keeps the loose ends: connections that
still have to lead somewhere. Every next step is tied to all loose ends.

Settings are copied as they were written, so nothing gets lost in between.
"""

from __future__ import annotations

from collections.abc import Mapping
from copy import deepcopy
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.template import is_template_string
from homeassistant.util import slugify

from .const import (
    CONF_ELSE,
    CONF_FLOW,
    CONF_MAX_STEPS,
    CONF_NEXT,
    CONF_THEN,
    LIMIT_MAX_STEPS,
)

# A loose end: a node, and the connection key that still leads nowhere.
type _End = tuple[str, str]

_SETTINGS = (
    "description",
    "mode",
    "max",
    "max_exceeded",
    "initial_state",
    "trigger_variables",
)
# Anything else is refused. Leaving it out would silently change what happens.
_KNOWN = {
    *_SETTINGS,
    "id",
    "alias",
    # These two do not change what an automation does, so a flow goes without.
    "trace",
    "hide_entity",
    "variables",
    "triggers",
    "conditions",
    "actions",
}
_OLD_NAMES = {"trigger": "triggers", "condition": "conditions", "action": "actions"}
_GROUPS = ("and", "or", "not")
# YAML reads these as something else than text.
_RESERVED = {"on", "off", "yes", "no", "true", "false", "null", "y", "n"}
# An alias can be a whole sentence.
_MAX_ID = 40


class ConvertError(HomeAssistantError):
    """This automation has something that a flow cannot do."""


def convert_automation(raw: Mapping[str, Any]) -> dict[str, Any]:
    """Return the flow that does the same as an automation."""
    config = {_OLD_NAMES.get(key, key): value for key, value in raw.items()}
    if "use_blueprint" in config:
        raise ConvertError("The blueprint is not filled in")
    if unknown := set(config) - _KNOWN:
        raise ConvertError(f"Unknown setting: {', '.join(sorted(unknown))}")

    builder = _Builder(config)
    nodes = builder.build()
    alias = config.get("alias") or config.get("id") or "Automation"
    flow: dict[str, Any] = {
        "id": str(config.get("id") or slugify(str(alias))),
        "alias": str(alias),
        **{key: config[key] for key in _SETTINGS if config.get(key) is not None},
    }
    if builder.repeats:
        # A classic automation has no limit of its own.
        flow[CONF_MAX_STEPS] = LIMIT_MAX_STEPS
    flow[CONF_FLOW] = nodes
    # The automation is still in use, so it must not change along.
    return deepcopy(flow)


class _Builder:
    """Collects the nodes."""

    def __init__(self, config: dict[str, Any]) -> None:
        """Initialize the builder."""
        self._config = config
        self._nodes: dict[str, dict[str, Any]] = {}
        self.repeats = False

    def build(self) -> dict[str, dict[str, Any]]:
        """Return all nodes, with the connections as short as possible."""
        ends = self._triggers(_as_list(self._config.get("triggers")))
        if variables := self._config.get("variables"):
            ends = self._add("variables", {"variables": variables}, ends)
        # A condition that says no leads nowhere here: nothing happens.
        ends, _ = self._conditions(_as_list(self._config.get("conditions")), ends)
        self._sequence(self._config.get("actions"), ends)
        self._drop_last_merges()

        for node in self._nodes.values():
            for key in (CONF_NEXT, CONF_THEN, CONF_ELSE):
                if key in node:
                    targets = list(dict.fromkeys(node.pop(key)))
                    node[key] = targets[0] if len(targets) == 1 else targets
        return self._nodes

    def _add(
        self, name: str, config: Mapping[str, Any], ends: list[_End]
    ) -> list[_End]:
        """Add a node behind the loose ends. Returns its own loose end."""
        base = slugify(str(config.get("alias") or name)) or "node"
        base = base[:_MAX_ID].strip("_") or "node"
        if base in _RESERVED or base.isdecimal():
            base = f"node_{base}"
        node_id, number = base, 2
        while node_id in self._nodes:
            node_id = f"{base}_{number}"
            number += 1
        self._nodes[node_id] = dict(config)
        self._tie(ends, node_id)
        return [(node_id, CONF_NEXT)]

    def _tie(self, ends: list[_End], target: str) -> None:
        """Let loose ends lead to a node."""
        for node_id, key in ends:
            self._nodes[node_id].setdefault(key, []).append(target)

    def _drop_last_merges(self) -> None:
        """Remove the merges that nothing comes after, they only clutter the drawing."""
        while last := [
            node_id
            for node_id, node in self._nodes.items()
            if "wait_for_all" in node and CONF_NEXT not in node
        ]:
            for node_id in last:
                del self._nodes[node_id]
            for node in self._nodes.values():
                for key in (CONF_NEXT, CONF_THEN, CONF_ELSE):
                    if key in node:
                        node[key] = [to for to in node[key] if to not in last]
                        if not node[key]:
                            del node[key]

    def _triggers(self, triggers: list[Any]) -> list[_End]:
        """Add the triggers."""
        flat: list[dict[str, Any]] = []
        for trigger in triggers:
            nested = isinstance(trigger, Mapping) and trigger.get("triggers")
            flat.extend(_as_list(nested) if nested else [trigger])
        if not flat:
            raise ConvertError("There is no trigger")

        ends: list[_End] = []
        for index, trigger in enumerate(flat):
            config = _renamed(trigger, "platform", "trigger")
            kind = str(config.get("trigger", "trigger"))
            # In a flow the id of the node is the default, here it is the position.
            config.setdefault("id", str(index))
            ends += self._add(_name(kind, config), config, [])
        self._forget_ids(flat)
        return ends

    def _forget_ids(self, triggers: list[dict[str, Any]]) -> None:
        """Leave out the ids that were added, when nothing looks at them."""
        rest = {k: v for k, v in self._config.items() if not k.startswith("trigger")}
        if "trigger" in str(rest):
            return
        for node, trigger in zip(self._nodes.values(), triggers, strict=True):
            if "id" not in trigger:
                del node["id"]

    def _conditions(
        self, conditions: list[Any], ends: list[_End]
    ) -> tuple[list[_End], list[_End]]:
        """Add conditions that all have to be met. Returns the ends for yes and no."""
        no: list[_End] = []
        for condition in conditions:
            ends, refused = self._condition(condition, ends)
            no += refused
        return ends, no

    def _condition(
        self, condition: Any, ends: list[_End]
    ) -> tuple[list[_End], list[_End]]:
        """Add one condition."""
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
        self._check_enabled(condition)
        ((node_id, _),) = self._add(_name(str(kind), condition), condition, ends)
        return [(node_id, CONF_THEN)], [(node_id, CONF_ELSE)]

    def _sequence(self, steps: Any, ends: list[_End]) -> list[_End]:
        """Add steps. Returns the loose ends at the end of the sequence.

        A condition between the steps that says no ends only this sequence, so
        that end comes out here too.
        """
        left: list[_End] = []
        for step in _steps(steps):
            if isinstance(step, str) or "condition" in step or _is_group(step):
                ends, refused = self._condition(step, ends)
                left += refused
            else:
                ends = self._step(step, ends)
        return ends + left

    def _step(self, step: dict[str, Any], ends: list[_End]) -> list[_End]:
        """Add one step, which can hold others."""
        self._check_enabled(step)
        for key, add in (
            ("sequence", self._add_sequence),
            ("if", self._add_if),
            ("choose", self._add_choose),
            ("parallel", self._add_parallel),
            ("repeat", self._add_repeat),
        ):
            if key in step:
                if step.get("enabled") is False:
                    return ends
                # One node cannot catch the errors of everything inside.
                if step.get("continue_on_error"):
                    raise ConvertError(f"'continue_on_error' on '{key}'")
                return add(step, ends)
        if "set_conversation_response" in step:
            raise ConvertError("'set_conversation_response'")
        if "stop" in step:
            if "response_variable" in step:
                raise ConvertError("'stop' with a 'response_variable'")
            if step.get("enabled") is False:
                return ends
            keys = ("alias", "stop", "error")
            self._add("stop", {key: step[key] for key in keys if key in step}, ends)
            return []

        config = _renamed(step, "service", "action")
        kind = str(
            config.get("action")
            or next((key for key in _STEP_NAMES if key in config), "action")
        )
        return self._add(_name(kind, config), config, ends)

    def _add_sequence(self, step: dict[str, Any], ends: list[_End]) -> list[_End]:
        """Add the steps of a sequence."""
        return self._sequence(step["sequence"], ends)

    def _add_if(self, step: dict[str, Any], ends: list[_End]) -> list[_End]:
        """Add an if."""
        yes, no = self._conditions(_as_list(step["if"]), ends)
        return self._sequence(step.get("then"), yes) + self._sequence(
            step.get("else"), no
        )

    def _add_choose(self, step: dict[str, Any], ends: list[_End]) -> list[_End]:
        """Add a choose: every option is tried when the one before it says no."""
        done: list[_End] = []
        for option in _as_list(step["choose"]):
            conditions = _as_list(option.get("conditions"))
            # Keep the name that somebody gave this option.
            if len(conditions) == 1 and option.get("alias"):
                only = conditions[0]
                if isinstance(only, Mapping):
                    conditions = [{"alias": option["alias"], **only}]
            yes, ends = self._conditions(conditions, ends)
            done += self._sequence(option.get("sequence"), yes)
        return done + self._sequence(step.get("default"), ends)

    def _add_parallel(self, step: dict[str, Any], ends: list[_End]) -> list[_End]:
        """Add paths side by side, and a node where they come together."""
        branches = _as_list(step["parallel"])
        if len(branches) < 2:
            return self._sequence(branches, ends)
        done: list[_End] = []
        for branch in branches:
            done += self._sequence(branch, ends)
        return self._add("wait_for_all", {"wait_for_all": None}, done)

    def _add_repeat(self, step: dict[str, Any], ends: list[_End]) -> list[_End]:
        """Add a loop: a connection back."""
        self.repeats = True
        repeat = step["repeat"]
        steps = repeat.get("sequence")
        name = {"alias": step["alias"]} if step.get("alias") else {}
        for key in ("count", "for_each"):
            if key in repeat:
                node = {**name, "repeat": {key: repeat[key]}}
                ((head, _),) = self._add("repeat", node, ends)
                self._tie(self._sequence(steps, [(head, CONF_THEN)]), head)
                return [(head, CONF_ELSE)]

        if "while" in repeat:
            conditions = _as_list(repeat["while"])
            if not conditions:
                raise ConvertError("A 'while' without conditions")
            # Only count when something looks at it, or has a count of its own.
            if "repeat" in str(repeat):
                ((head, _),) = self._add("repeat", {**name, "repeat": None}, ends)
                yes, no = self._conditions(conditions, [(head, CONF_THEN)])
            else:
                before = len(self._nodes)
                yes, no = self._conditions(conditions, ends)
                head = list(self._nodes)[before]
            self._tie(self._sequence(steps, yes), head)
            return no

        until = [
            item
            for item in _as_list(repeat["until"])
            if isinstance(item, str) or item.get("enabled") is not False
        ]
        ((head, _),) = self._add("repeat", {**name, "repeat": None}, ends)
        ends = self._sequence(steps, [(head, CONF_THEN)])
        if not until:
            return ends
        # Turned around: a condition that cannot be checked says no, and that has to
        # end the loop here instead of keeping it going forever.
        again, done = self._conditions(
            [{"alias": "Not done yet", "not": [{"and": until}]}], ends
        )
        self._tie(again, head)
        return done

    @staticmethod
    def _check_enabled(step: Mapping[str, Any]) -> None:
        """Refuse a template that decides if a step is enabled."""
        if not isinstance(step.get("enabled", True), bool):
            raise ConvertError("A template for 'enabled'")


_STEP_NAMES = (
    "delay",
    "wait_template",
    "wait_for_trigger",
    "event",
    "scene",
    "variables",
    "type",
)


def _as_list(value: Any) -> list[Any]:
    """Return a list, whatever was written."""
    if value is None:
        return []
    return value if isinstance(value, list) else [value]


def _steps(value: Any) -> list[Any]:
    """Return the steps of a sequence, also if there are lists inside."""
    steps: list[Any] = []
    for step in _as_list(value):
        steps.extend(_steps(step) if isinstance(step, list) else [step])
    return steps


def _is_group(step: Mapping[str, Any]) -> bool:
    """Return if this is the short way to write and, or and not."""
    return any(key in step for key in _GROUPS)


def _renamed(config: Mapping[str, Any], old: str, new: str) -> dict[str, Any]:
    """Return the settings with the present name of a key."""
    return {(new if key == old else key): value for key, value in config.items()}


def _name(kind: str, config: Mapping[str, Any]) -> str:
    """Return a name for a node: what it does, and with what."""
    target = config.get("target")
    entity = config.get("entity_id") or (
        target.get("entity_id") if isinstance(target, Mapping) else None
    )
    if isinstance(entity, list) and len(entity) == 1:
        entity = entity[0]
    if isinstance(entity, str) and entity.count(".") == 1 and "{" not in entity:
        return f"{kind.split('.')[-1]}_{entity.split('.')[1]}"
    return kind
