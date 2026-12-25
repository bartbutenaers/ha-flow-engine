"""Read flows.yaml and turn every flow into a validated graph.

A node is a plain piece of Home Assistant configuration (a trigger, a condition
or an action). The only additions are the keys that connect nodes:

- ``next`` is what comes after a trigger, an action and ``wait_for_all``
- ``then`` and ``else`` are the two sides of a condition and of ``repeat``
- ``on_error`` is taken when an action fails, ``else`` when a wait takes too long
"""

from __future__ import annotations

from dataclasses import dataclass, field
from enum import StrEnum
import logging
import os
from pathlib import Path
import re
from typing import Any

from homeassistant.const import (
    CONF_ALIAS,
    CONF_ENABLED,
    CONF_ID,
    CONF_MODE,
    CONF_NOTE,
)
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.condition import async_validate_condition_config
from homeassistant.helpers.script import async_validate_actions_config
from homeassistant.helpers.script_variables import ScriptVariables
from homeassistant.helpers.trigger import async_validate_trigger_config
from homeassistant.util import yaml as yaml_util
import probatio

from .const import (
    CONF_ELSE,
    CONF_FLOW,
    CONF_INITIAL_STATE,
    CONF_LAYOUT,
    CONF_MAX,
    CONF_MAX_EXCEEDED,
    CONF_MAX_STEPS,
    CONF_NEXT,
    CONF_ON_ERROR,
    CONF_REPEAT,
    CONF_STOP,
    CONF_THEN,
    CONF_TRIGGER_VARIABLES,
    CONF_VARIABLES,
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
_TREE_ACTIONS = ("if", "choose", "parallel", "sequence")
_WAITS = ("wait_for_trigger", "wait_template")
LINKS = (CONF_NEXT, CONF_THEN, CONF_ELSE, CONF_ON_ERROR)
_SILENT = "SILENT"
_LEVELS = logging.getLevelNamesMapping()


class FlowConfigError(HomeAssistantError):
    """A flow, or the file it is in, is not valid."""


class NodeType(StrEnum):
    """What a node does."""

    TRIGGER = "trigger"
    CONDITION = "condition"
    ACTION = "action"
    VARIABLES = "variables"
    REPEAT = "repeat"
    WAIT_FOR_ALL = "wait_for_all"
    STOP = "stop"


_ALLOWED_LINKS = {
    NodeType.TRIGGER: (CONF_NEXT,),
    NodeType.CONDITION: (CONF_THEN, CONF_ELSE),
    NodeType.ACTION: (CONF_NEXT, CONF_ON_ERROR),
    NodeType.VARIABLES: (CONF_NEXT, CONF_ON_ERROR),
    NodeType.REPEAT: (CONF_THEN, CONF_ELSE),
    NodeType.WAIT_FOR_ALL: (CONF_NEXT,),
    NodeType.STOP: (),
}


@dataclass(slots=True)
class Node:
    """One node of a flow."""

    id: str
    # As written in flows.yaml, where `1:` is a number.
    key: Any
    type: NodeType
    config: Any
    # Per connection key, such as `next`, the nodes it leads to.
    links: dict[str, list[str]] = field(default_factory=dict)
    enabled: bool = True

    @property
    def targets(self) -> set[str]:
        """Return every node this node can lead to."""
        return {target for targets in self.links.values() for target in targets}


@dataclass(slots=True)
class FlowConfig:
    """A validated flow."""

    id: str
    alias: str
    mode: str
    max_runs: int
    max_steps: int
    # A level of the logging module, or nothing to keep quiet.
    max_exceeded: int | None
    initial_state: bool | None
    trigger_variables: ScriptVariables | None
    nodes: dict[str, Node]
    raw: dict[str, Any]
    # Worked out once, because runs need it after every step.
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
        probatio.Optional(CONF_MAX_EXCEEDED, default="WARNING"): probatio.All(
            probatio.Upper, probatio.In([_SILENT, *_LEVELS])
        ),
        probatio.Optional(CONF_INITIAL_STATE): cv.boolean,
        probatio.Optional(CONF_TRIGGER_VARIABLES): cv.SCRIPT_VARIABLES_SCHEMA,
        probatio.Required(CONF_FLOW): probatio.All(dict, probatio.Length(min=1)),
        # Only used by the editor, never by the engine.
        probatio.Optional(CONF_LAYOUT): probatio.Any(None, dict),
    }
)


_REPEAT_SCHEMA = probatio.Any(
    None,
    probatio.Schema(
        {
            probatio.Exclusive("count", "repeat"): probatio.Any(
                probatio.All(probatio.Coerce(int), probatio.Range(min=0)), cv.template
            ),
            probatio.Exclusive("for_each", "repeat"): probatio.Any(
                cv.dynamic_template, probatio.All(list, cv.template_complex)
            ),
        }
    ),
)


def load_flows_file(config_dir: str) -> list[Any]:
    """Read flows.yaml. Runs in the executor."""
    path = os.path.join(config_dir, FLOWS_FILE)
    # Normal for somebody who has no flows yet.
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
    # A target that is there twice would also run twice.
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
    if CONF_REPEAT in config:
        return NodeType.REPEAT
    if CONF_VARIABLES in config and "action" not in config:
        return NodeType.VARIABLES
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

    # A copy, because `raw` is compared with the file later on.
    config = dict(raw)
    kind = _node_type(node_id, config)

    links = {
        key: _targets(node_id, key, config.pop(key)) for key in LINKS if key in config
    }
    allowed = _ALLOWED_LINKS[kind]
    if kind is NodeType.ACTION and any(key in config for key in _WAITS):
        allowed = (*allowed, CONF_ELSE)
    for key in links:
        if key not in allowed:
            use = " and ".join(f"'{item}'" for item in allowed) or "no connections"
            raise FlowConfigError(
                f"Node '{node_id}' is a {kind}: use {use}, not '{key}'"
            )
    if kind is NodeType.ACTION and CONF_ELSE in links:
        if "timeout" not in config:
            raise FlowConfigError(f"Node '{node_id}': 'else' needs a 'timeout'")
        # The connection says what happens then.
        config["continue_on_timeout"] = True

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
        links=links,
        enabled=enabled,
    )


async def _async_validate_settings(
    hass: HomeAssistant, node_id: str, kind: NodeType, config: dict[str, Any]
) -> Any:
    """Have Home Assistant validate the settings of a node."""
    if kind is NodeType.TRIGGER:
        # Without an id of its own, `condition: trigger` can use the node id.
        config.setdefault(CONF_ID, node_id)
        triggers = await async_validate_trigger_config(hass, cv.TRIGGER_SCHEMA(config))
        # The panel and the runs show which node started, so each needs its own.
        if len(triggers) != 1:
            raise FlowConfigError(f"Node '{node_id}' must hold exactly one trigger")
        return triggers[0]
    if kind is NodeType.CONDITION:
        return await async_validate_condition_config(hass, cv.CONDITION_SCHEMA(config))
    if kind in (NodeType.ACTION, NodeType.VARIABLES):
        return await async_validate_actions_config(hass, cv.SCRIPT_SCHEMA([config]))

    # Home Assistant does not know these nodes, so typos have to be found here.
    known = {CONF_ALIAS, CONF_ENABLED, CONF_NOTE, str(kind)}
    if kind is NodeType.STOP:
        known.add("error")
    if unknown := set(config) - known:
        raise FlowConfigError(
            f"Node '{node_id}': unknown setting {', '.join(sorted(map(str, unknown)))}"
        )
    if kind is NodeType.REPEAT:
        config[CONF_REPEAT] = _REPEAT_SCHEMA(config[CONF_REPEAT]) or {}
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
        max_exceeded=_LEVELS.get(data[CONF_MAX_EXCEEDED]),
        initial_state=data.get(CONF_INITIAL_STATE),
        trigger_variables=data.get(CONF_TRIGGER_VARIABLES),
        nodes=nodes,
        raw=raw,
        reachable=reachable,
    )
    if not flow.triggers:
        raise FlowConfigError("The flow has no trigger")

    used = {node.id for node in flow.triggers}
    for node in flow.triggers:
        used |= reachable[node.id]
    # Not an error, because somebody can still be working on it.
    if loose := sorted(set(nodes) - used):
        LOGGER.warning(
            "Flow '%s': no trigger leads to %s", flow.alias, ", ".join(loose)
        )
    return flow
