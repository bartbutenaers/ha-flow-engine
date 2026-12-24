"""Read flows.yaml and turn every flow into a validated graph.

A node is a plain piece of Home Assistant configuration (a trigger, a condition
or an action). The only additions are the keys that connect nodes:

- triggers, actions and ``wait_for_all`` nodes use ``next``
- conditions use ``then`` and ``else``
"""

from __future__ import annotations

from dataclasses import dataclass, field
from enum import StrEnum
import os
from pathlib import Path
import re
from typing import Any

from homeassistant.const import CONF_ALIAS, CONF_ENABLED, CONF_ID, CONF_MODE
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.condition import async_validate_condition_config
from homeassistant.helpers.script import async_validate_actions_config
from homeassistant.helpers.trigger import async_validate_trigger_config
from homeassistant.util import yaml as yaml_util
import probatio

from .const import (
    CONF_ELSE,
    CONF_FLOW,
    CONF_LAYOUT,
    CONF_MAX,
    CONF_MAX_STEPS,
    CONF_NEXT,
    CONF_STOP,
    CONF_THEN,
    CONF_WAIT_FOR_ALL,
    DEFAULT_MAX,
    DEFAULT_MAX_STEPS,
    FLOWS_FILE,
    LIMIT_MAX,
    LIMIT_MAX_STEPS,
    LOGGER,
    MODE_SINGLE,
    MODES,
)

_NODE_ID = re.compile(r"^[a-z0-9_]+$")
_CONDITION_KEYS = ("condition", "and", "or", "not")
# These build a tree inside one step, which is what the connections are for.
_TREE_ACTIONS = ("if", "choose", "parallel", "repeat", "sequence")


class FlowConfigError(HomeAssistantError):
    """A flow, or the file it is in, is not valid."""


class NodeType(StrEnum):
    """What a node does."""

    TRIGGER = "trigger"
    CONDITION = "condition"
    ACTION = "action"
    WAIT_FOR_ALL = "wait_for_all"
    STOP = "stop"


@dataclass(slots=True)
class Node:
    """One node of a flow."""

    id: str
    # As written in flows.yaml, where `1:` is a number.
    key: Any
    type: NodeType
    config: Any
    next: list[str] = field(default_factory=list)
    then: list[str] = field(default_factory=list)
    otherwise: list[str] = field(default_factory=list)
    enabled: bool = True

    @property
    def targets(self) -> set[str]:
        """Return every node this node can lead to."""
        return {*self.next, *self.then, *self.otherwise}


@dataclass(slots=True)
class FlowConfig:
    """A validated flow."""

    id: str
    alias: str
    mode: str
    max_runs: int
    max_steps: int
    nodes: dict[str, Node]
    raw: dict[str, Any]
    reachable: dict[str, set[str]]

    @property
    def triggers(self) -> list[Node]:
        """Return the trigger nodes."""
        return [n for n in self.nodes.values() if n.type is NodeType.TRIGGER]


def _up_to(limit: int) -> Any:
    """Accept a whole number from 1 to a limit."""
    return probatio.All(probatio.Coerce(int), probatio.Range(min=1, max=limit))


_FLOW_SCHEMA = probatio.Schema(
    {
        probatio.Required(CONF_ID): probatio.All(cv.string, probatio.Length(min=1)),
        probatio.Optional(CONF_ALIAS): cv.string,
        probatio.Optional("description"): probatio.Any(None, cv.string),
        probatio.Optional(CONF_MODE, default=MODE_SINGLE): probatio.In(MODES),
        probatio.Optional(CONF_MAX, default=DEFAULT_MAX): _up_to(LIMIT_MAX),
        probatio.Optional(CONF_MAX_STEPS, default=DEFAULT_MAX_STEPS): _up_to(
            LIMIT_MAX_STEPS
        ),
        probatio.Required(CONF_FLOW): probatio.All(dict, probatio.Length(min=1)),
        # Only used by the editor, never by the engine.
        probatio.Optional(CONF_LAYOUT): probatio.Any(None, dict),
    }
)


def load_flows_file(config_dir: str) -> list[Any]:
    """Read flows.yaml. Runs in the executor."""
    path = os.path.join(config_dir, FLOWS_FILE)
    if not os.path.exists(path):
        return []
    try:
        data = yaml_util.load_yaml(path, yaml_util.Secrets(Path(config_dir)))
    except (HomeAssistantError, OSError) as err:
        raise FlowConfigError(f"{FLOWS_FILE} cannot be read: {err}") from err
    if not data:
        return []
    if not isinstance(data, list):
        raise FlowConfigError(f"{FLOWS_FILE} must contain a list of flows")
    return data


def _targets(node_id: str, key: str, value: Any) -> list[str]:
    """Return the node ids behind a connection key, without doubles."""
    if value is None:
        return []
    values = value if isinstance(value, list) else [value]
    if not all(isinstance(item, str) for item in values):
        raise FlowConfigError(f"Node '{node_id}': '{key}' must hold node ids")
    return list(dict.fromkeys(values))


def _node_type(node_id: str, config: dict[str, Any]) -> NodeType:
    """Work out what kind of node this is."""
    if CONF_WAIT_FOR_ALL in config:
        return NodeType.WAIT_FOR_ALL
    if "trigger" in config or "platform" in config:
        return NodeType.TRIGGER
    if any(key in config for key in _CONDITION_KEYS):
        return NodeType.CONDITION
    if CONF_STOP in config:
        return NodeType.STOP
    for key in _TREE_ACTIONS:
        if key in config:
            raise FlowConfigError(
                f"Node '{node_id}': '{key}' is not supported,"
                " connect separate nodes instead"
            )
    return NodeType.ACTION


async def _async_parse_node(hass: HomeAssistant, node_id: Any, raw: Any) -> Node:
    """Validate one node."""
    if isinstance(node_id, bool):
        raise FlowConfigError(
            "YAML reads a node id like on, off, yes or no as true or false,"
            " choose another id"
        )
    raw_id = node_id
    node_id = str(node_id)
    if not _NODE_ID.match(node_id):
        raise FlowConfigError(
            f"Node id '{node_id}' may only hold lowercase letters, digits and _"
        )
    if not isinstance(raw, dict):
        raise FlowConfigError(f"Node '{node_id}' must hold settings")

    config = dict(raw)
    kind = _node_type(node_id, config)

    links = {
        key: _targets(node_id, key, config.pop(key, None))
        for key in (CONF_NEXT, CONF_THEN, CONF_ELSE)
        if key in config
    }
    allowed: tuple[str, ...]
    if kind is NodeType.CONDITION:
        allowed = (CONF_THEN, CONF_ELSE)
    elif kind is NodeType.STOP:
        allowed = ()
    else:
        allowed = (CONF_NEXT,)
    for key in links:
        if key not in allowed:
            use = " and ".join(f"'{item}'" for item in allowed) or "no connections"
            raise FlowConfigError(
                f"Node '{node_id}' is a {kind}: use {use}, not '{key}'"
            )

    enabled = config.get(CONF_ENABLED, True)
    if not isinstance(enabled, bool):
        raise FlowConfigError(f"Node '{node_id}': 'enabled' must be true or false")

    try:
        validated = await _async_validate_settings(hass, node_id, kind, config)
    except FlowConfigError:
        raise
    except (probatio.Invalid, HomeAssistantError, ValueError) as err:
        raise FlowConfigError(f"Node '{node_id}': {err}") from err
    return Node(
        id=node_id,
        key=raw_id,
        type=kind,
        config=validated,
        next=links.get(CONF_NEXT, []),
        then=links.get(CONF_THEN, []),
        otherwise=links.get(CONF_ELSE, []),
        enabled=enabled,
    )


async def _async_validate_settings(
    hass: HomeAssistant, node_id: str, kind: NodeType, config: dict[str, Any]
) -> Any:
    """Have Home Assistant validate the settings of a node."""
    if kind is NodeType.TRIGGER:
        # The node id doubles as trigger id, so `condition: trigger` works too.
        config[CONF_ID] = node_id
        triggers = await async_validate_trigger_config(hass, cv.TRIGGER_SCHEMA(config))
        if len(triggers) != 1:
            raise FlowConfigError(f"Node '{node_id}' must hold exactly one trigger")
        return triggers[0]
    if kind is NodeType.CONDITION:
        return await async_validate_condition_config(hass, cv.CONDITION_SCHEMA(config))
    if kind is NodeType.ACTION:
        return await async_validate_actions_config(hass, cv.SCRIPT_SCHEMA([config]))

    known = {CONF_ALIAS, CONF_ENABLED, str(kind)}
    if kind is NodeType.STOP:
        known.add("error")
    if unknown := set(config) - known:
        raise FlowConfigError(
            f"Node '{node_id}': unknown setting {', '.join(sorted(map(str, unknown)))}"
        )
    return config


def _reachable(nodes: dict[str, Node]) -> dict[str, set[str]]:
    """Return, for every node, all nodes that can still follow after it."""
    result: dict[str, set[str]] = {}
    for node_id, node in nodes.items():
        seen: set[str] = set()
        todo = list(node.targets)
        while todo:
            current = todo.pop()
            if current in seen:
                continue
            seen.add(current)
            todo.extend(nodes[current].targets)
        result[node_id] = seen
    return result


async def async_parse_flow(hass: HomeAssistant, raw: Any) -> FlowConfig:
    """Validate one flow. Raises FlowConfigError with a readable reason."""
    try:
        data = _FLOW_SCHEMA(raw)
    except probatio.Invalid as err:
        raise FlowConfigError(str(err)) from err

    nodes: dict[str, Node] = {}
    for node_id, node_raw in data[CONF_FLOW].items():
        node = await _async_parse_node(hass, node_id, node_raw)
        nodes[node.id] = node

    for node in nodes.values():
        for target in node.targets:
            if target not in nodes:
                raise FlowConfigError(
                    f"Node '{node.id}' leads to '{target}', which does not exist"
                )
            if nodes[target].type is NodeType.TRIGGER:
                raise FlowConfigError(
                    f"Node '{node.id}' leads to '{target}',"
                    " but a trigger can only start a flow"
                )

    reachable = _reachable(nodes)
    flow = FlowConfig(
        id=data[CONF_ID],
        alias=data.get(CONF_ALIAS) or data[CONF_ID],
        mode=data[CONF_MODE],
        max_runs=data[CONF_MAX],
        max_steps=data[CONF_MAX_STEPS],
        nodes=nodes,
        raw=raw,
        reachable=reachable,
    )
    if not flow.triggers:
        raise FlowConfigError("The flow has no trigger")

    used = {node.id for node in flow.triggers}
    for node in flow.triggers:
        used |= reachable[node.id]
    if loose := sorted(set(nodes) - used):
        LOGGER.warning(
            "Flow '%s': no trigger leads to %s", flow.alias, ", ".join(loose)
        )
    return flow
