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

# A loose end: a node, and the connection key that still leads nowhere.
type End = tuple[str, str]

_LINKS = (CONF_NEXT, CONF_THEN, CONF_ELSE)
# YAML reads these as something else than text.
_RESERVED = {"on", "off", "yes", "no", "true", "false", "null", "y", "n"}
# An alias can be a whole sentence.
_MAX_ID = 40


class Graph:
    """Collects the nodes."""

    def __init__(self) -> None:
        """Initialize an empty graph."""
        self.nodes: dict[str, dict[str, Any]] = {}

    def add(self, name: str, config: Mapping[str, Any], ends: list[End]) -> list[End]:
        """Add a node behind the loose ends. Returns its own loose end."""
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
        """Let loose ends lead to a node."""
        for node_id, key in ends:
            self.nodes[node_id].setdefault(key, []).append(target)

    def finish(self) -> dict[str, dict[str, Any]]:
        """Return all nodes, with the connections as short as possible."""
        self._drop_last_merges()
        for node in self.nodes.values():
            for key in _LINKS:
                if key in node:
                    targets = list(dict.fromkeys(node.pop(key)))
                    node[key] = targets[0] if len(targets) == 1 else targets
        return self.nodes

    def _drop_last_merges(self) -> None:
        """Remove the merges that nothing comes after, they only clutter the drawing."""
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
