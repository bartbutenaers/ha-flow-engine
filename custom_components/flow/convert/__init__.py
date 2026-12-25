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

from homeassistant.util import slugify

from ..const import CONF_FLOW, CONF_MAX_STEPS, LIMIT_MAX_STEPS
from .common import ConvertError, as_list
from .converter import Converter

__all__ = ["ConvertError", "convert_automation"]

# These mean the same for a flow.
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


def convert_automation(raw: Mapping[str, Any]) -> dict[str, Any]:
    """Return the flow that does the same as an automation."""
    config = {_OLD_NAMES.get(key, key): value for key, value in raw.items()}
    if "use_blueprint" in config:
        raise ConvertError("The blueprint is not filled in")
    if unknown := set(config) - _KNOWN:
        raise ConvertError(f"Unknown setting: {', '.join(sorted(unknown))}")

    converter = Converter()
    ends = converter.triggers(config)
    if variables := config.get("variables"):
        ends = converter.graph.add("variables", {"variables": variables}, ends)
    # A condition that says no leads nowhere here: nothing happens.
    ends, _ = converter.conditions(as_list(config.get("conditions")), ends)
    converter.sequence(config.get("actions"), ends)

    alias = config.get("alias") or config.get("id") or "Automation"
    flow: dict[str, Any] = {
        "id": str(config.get("id") or slugify(str(alias))),
        "alias": str(alias),
        **{key: config[key] for key in _SETTINGS if config.get(key) is not None},
    }
    if converter.repeats:
        # A classic automation has no limit of its own.
        flow[CONF_MAX_STEPS] = LIMIT_MAX_STEPS
    flow[CONF_FLOW] = converter.graph.finish()
    # The automation is still in use, so it must not change along.
    return deepcopy(flow)
