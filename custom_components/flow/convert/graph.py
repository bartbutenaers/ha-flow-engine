"""The nodes and connections that the converter makes."""

from collections.abc import Mapping
from typing import Any

from homeassistant.util import slugify

from custom_components.flow.const import (
    CONF_ELSE,
    CONF_NEXT,
    CONF_THEN,
    CONF_WAIT_FOR_ALL,
)

# A loose end is a connection that does not lead anywhere yet: the node where it starts,
# and its key, such as `next`. The next step is tied to it.
type End = tuple[str, str]

_LINKS = (CONF_NEXT, CONF_THEN, CONF_ELSE)
# YAML reads these as true, false or nothing, so they cannot be the name of a node.
_RESERVED = {"on", "off", "yes", "no", "true", "false", "null", "y", "n"}
# The name of a node is made from its alias, and that can be a whole sentence.
_MAX_ID = 40


class Graph:
    """The flow while it is being made. Nodes are added one by one."""

    def __init__(self) -> None:
        """Initialize an empty graph."""
        self.nodes: dict[str, dict[str, Any]] = {}

    def add(self, name: str, config: Mapping[str, Any], ends: list[End]) -> list[End]:
        """Add a node, and lead all loose ends to it. Returns its own loose end."""
        base = slugify(str(config.get("alias") or name)) or "node"
        base = base[:_MAX_ID].strip("_") or "node"
        if base in _RESERVED or base.isdecimal():
            base = f"node_{base}"
        node_id, number = base, 2
        while node_id in self.nodes:
            node_id = f"{base}_{number}"
            number += 1
        self.nodes[node_id] = dict(config)
        self.tie(ends, node_id)
        return [(node_id, CONF_NEXT)]

    def tie(self, ends: list[End], target: str) -> None:
        """Lead loose ends to a node. With an earlier node, that makes a loop."""
        for node_id, key in ends:
            self.nodes[node_id].setdefault(key, []).append(target)

    def finish(self) -> dict[str, dict[str, Any]]:
        """Return all nodes, in the form that flows.yaml has."""
        self._drop_last_merges()
        for node in self.nodes.values():
            for key in _LINKS:
                if key in node:
                    targets = list(dict.fromkeys(node.pop(key)))
                    node[key] = targets[0] if len(targets) == 1 else targets
        return self.nodes

    def _drop_last_merges(self) -> None:
        """Remove every `wait_for_all` node that nothing comes after.

        Waiting there has no use, and only clutters the drawing. Done again after each
        removal, because then another one can have become the last.
        """
        while last := [
            node_id
            for node_id, node in self.nodes.items()
            if CONF_WAIT_FOR_ALL in node and CONF_NEXT not in node
        ]:
            for node_id in last:
                del self.nodes[node_id]
            for node in self.nodes.values():
                for key in _LINKS:
                    if key in node:
                        node[key] = [to for to in node[key] if to not in last]
                        if not node[key]:
                            del node[key]
