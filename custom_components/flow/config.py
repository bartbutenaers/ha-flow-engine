"""Check a flow from flows.yaml, and turn it into nodes and connections.

A node is a plain piece of Home Assistant configuration (a trigger, a condition or an
action). The only additions are the keys that connect nodes:

- `next` is what comes after a trigger, an action and `wait_for_all`
- `then` and `else` are the two sides of a condition and of `repeat`
- `on_error` is taken when an action fails, `else` when a wait takes too long
"""

from dataclasses import dataclass
import logging
import re
from typing import Any

from homeassistant.const import CONF_ALIAS, CONF_ENABLED, CONF_ID, CONF_MODE
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.script_variables import ScriptVariables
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
    CONF_THEN,
    CONF_TRIGGER_VARIABLES,
    DEFAULT_MAX,
    DEFAULT_MAX_STEPS,
    LIMIT_MAX,
    LIMIT_MAX_STEPS,
    LOGGER,
    MODE_SINGLE,
    MODES,
)
from .errors import FlowConfigError
from .nodes import Node, kind_of

_NODE_ID = re.compile(r"^[a-z0-9_]+$")
LINKS = (CONF_NEXT, CONF_THEN, CONF_ELSE, CONF_ON_ERROR)
_SILENT = "SILENT"
_LEVELS = logging.getLevelNamesMapping()


@dataclass(slots=True)
class FlowConfig:
    """A flow that was checked, so the engine can trust everything in it."""

    id: str
    alias: str
    mode: str
    max_runs: int
    max_steps: int
    # How loud to log a trigger that is refused because there are enough runs already. A
    # level of the logging module, or None for `silent`.
    max_exceeded: int | None
    # If the flow is on after a start of Home Assistant. None means: as it was before.
    initial_state: bool | None
    trigger_variables: ScriptVariables | None
    nodes: dict[str, Node]
    # The flow exactly as it is in flows.yaml.
    raw: dict[str, Any]
    # For every node, all nodes that can still come after it. This tells a
    # `wait_for_all` node if another path can still arrive. Worked out once, because it
    # is needed after every step.
    reachable: dict[str, set[str]]

    @property
    def triggers(self) -> list[Node]:
        """Return the trigger nodes."""
        return [n for n in self.nodes.values() if n.kind.starts]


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
        # Where the editor draws the nodes. The engine does not use it.
        probatio.Optional(CONF_LAYOUT): probatio.Any(None, dict),
    }
)


def _targets(node_id: str, key: str, value: Any) -> list[str]:
    """Return the node ids behind a connection key, without doubles."""
    if value is None:
        return []
    values = value if isinstance(value, list) else [value]
    if not all(isinstance(item, str) for item in values):
        raise FlowConfigError("targets_not_ids", node=node_id, key=key)
    # The same node twice would run it twice, side by side.
    return list(dict.fromkeys(values))


async def _async_parse_node(hass: HomeAssistant, node_id: Any, raw: Any) -> Node:
    """Check one node. Every type has its own rules, see `nodes/`."""
    # YAML turns a name such as `on` or `yes` into true.
    if isinstance(node_id, bool):
        raise FlowConfigError("node_id_is_boolean")
    raw_id = node_id
    node_id = str(node_id)
    if not _NODE_ID.match(node_id):
        raise FlowConfigError("node_id_invalid", node=node_id)
    if not isinstance(raw, dict):
        raise FlowConfigError("node_empty", node=node_id)

    # A copy, because the connections are taken out of it below. `raw` has to stay as it
    # is in flows.yaml, to notice later if somebody changed the flow.
    config = dict(raw)
    kind = kind_of(config)
    kind.check(node_id, config)

    links = {
        key: _targets(node_id, key, config.pop(key)) for key in LINKS if key in config
    }
    allowed = kind.links_of(config)
    for key in links:
        if key not in allowed:
            if not allowed:
                raise FlowConfigError("no_links_allowed", node=node_id, type=kind.name)
            names = ", ".join(f'"{item}"' for item in allowed)
            raise FlowConfigError(
                "link_not_allowed",
                node=node_id,
                type=kind.name,
                allowed=names,
                key=key,
            )

    enabled = config.get(CONF_ENABLED, True)
    # Home Assistant also accepts a template here. A flow does not, because it skips
    # disabled nodes already while loading.
    if not isinstance(enabled, bool):
        raise FlowConfigError("enabled_not_boolean", node=node_id)

    try:
        validated = await kind.async_validate(hass, node_id, config, links)
    except FlowConfigError:
        raise
    except (probatio.Invalid, HomeAssistantError, ValueError) as err:
        raise FlowConfigError("node_invalid", node=node_id, error=err) from err
    return Node(
        id=node_id,
        key=raw_id,
        kind=kind,
        config=validated,
        links=links,
        enabled=enabled,
    )


def _reachable(nodes: dict[str, Node]) -> dict[str, set[str]]:
    """Return, for every node, all nodes that can still come after it.

    Follows all connections, also around a loop. So a node in a loop comes after itself.
    """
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
        raise FlowConfigError("flow_invalid", error=err) from err

    nodes: dict[str, Node] = {}
    for node_id, node_raw in data[CONF_FLOW].items():
        node = await _async_parse_node(hass, node_id, node_raw)
        nodes[node.id] = node

    for node in nodes.values():
        for target in node.targets:
            if target not in nodes:
                raise FlowConfigError("target_missing", node=node.id, target=target)
            if nodes[target].kind.starts:
                raise FlowConfigError("target_is_trigger", node=node.id, target=target)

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
        raise FlowConfigError("no_trigger")

    used = {node.id for node in flow.triggers}
    for node in flow.triggers:
        used |= reachable[node.id]
    # Only a warning. Somebody who is still working on a flow often has nodes that are
    # not connected yet.
    if loose := sorted(set(nodes) - used):
        LOGGER.warning(
            "Flow '%s': no trigger leads to %s", flow.alias, ", ".join(loose)
        )
    return flow
