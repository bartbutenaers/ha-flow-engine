"""A path: one of the routes that a run is following at the same moment.

A run starts with one path. When a node leads to several nodes, the path splits, and
from there on each copy goes its own way. A `wait_for_all` node joins them again. Every
path has its own variables, so paths side by side cannot change each other's values.
"""

from collections.abc import Mapping
from dataclasses import dataclass, field
from itertools import count
from typing import Any


@dataclass(frozen=True, slots=True)
class Loop:
    """How far a path is in the loop of one `repeat` node.

    Kept with the path and not with the node, because several paths can go around in the
    same loop at once.
    """

    # How many times the path went around, so 1 during the first time.
    index: int
    # How often in total. None when only a condition can end the loop.
    count: int | None
    # The values of `for_each`. None when it only counts.
    items: list[Any] | None
    # The `repeat` variable from before this loop. With a loop inside a loop, the outer
    # one needs its own count back when the inner one is done.
    outer: Any


# Hands out 0, 1, 2 and so on, to know which of two changes came last. The clock cannot
# tell, because two changes can happen at the same moment.
_order = count()


@dataclass(slots=True)
class Path:
    """One route of a run: the node where it is now, and the variables it has there."""

    node: str
    variables: dict[str, Any]
    # For every `repeat` node that this path is inside of, by the id of the node.
    loops: dict[str, Loop] = field(default_factory=dict)
    # The number from `_order` at which each variable was set. When paths join, the
    # value that was set last wins.
    written: dict[str, int] = field(default_factory=dict)

    def fork(self, node: str) -> Path:
        """Return a copy that goes on from another node.

        Used when a node leads to several others. The copy has its own variables, so
        what one path sets does not show up in the other.
        """
        return Path(node, dict(self.variables), dict(self.loops), dict(self.written))

    def write(self, values: Mapping[str, Any]) -> None:
        """Set variables, and note when, so that `merge` knows which value is newest."""
        stamp = next(_order)
        for key, value in values.items():
            # An action hands back all variables, also those that it did not touch.
            # Those must not count as newly set.
            if key not in self.variables or self.variables[key] is not value:
                self.variables[key] = value
                self.written[key] = stamp

    def merge(self, other: Path) -> None:
        """Add the variables of another path, when both join in a `wait_for_all` node.

        When both have the same variable, the value that was set last stays.
        """
        self.loops.update(other.loops)
        for key, value in other.variables.items():
            stamp = other.written.get(key, -1)
            if key not in self.variables or stamp > self.written.get(key, -1):
                self.variables[key] = value
                self.written[key] = stamp
