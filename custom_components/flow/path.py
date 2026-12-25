"""Where a path of a run is, and what it knows."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from itertools import count
from typing import Any


@dataclass(frozen=True, slots=True)
class Loop:
    """How far a path is in a repeat node."""

    index: int
    count: int | None
    items: list[Any] | None
    # The `repeat` variable of the loop around this one.
    outer: Any


# Not the time, because two changes can happen at the same moment.
_order = count()


@dataclass(slots=True)
class Path:
    """Where a path is, and what it knows."""

    node: str
    variables: dict[str, Any]
    loops: dict[str, Loop] = field(default_factory=dict)
    # When each variable was set, so merging keeps the newest value.
    written: dict[str, int] = field(default_factory=dict)

    def fork(self, node: str) -> Path:
        """Return a copy that goes its own way from a node."""
        return Path(node, dict(self.variables), dict(self.loops), dict(self.written))

    def write(self, values: Mapping[str, Any]) -> None:
        """Set variables."""
        stamp = next(_order)
        for key, value in values.items():
            if key not in self.variables or self.variables[key] is not value:
                self.variables[key] = value
                self.written[key] = stamp

    def merge(self, other: Path) -> None:
        """Take over what another path knows."""
        self.loops.update(other.loops)
        for key, value in other.variables.items():
            stamp = other.written.get(key, -1)
            if key not in self.variables or stamp > self.written.get(key, -1):
                self.variables[key] = value
                self.written[key] = stamp
