"""The types of nodes. A new one is a file here, and a line in the list below."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from .action import ActionNode
from .base import Node, NodeKind
from .condition import ConditionNode
from .repeat import RepeatNode
from .stop import StopNode
from .trigger import TriggerNode
from .variables import VariablesNode
from .wait import WaitNode
from .wait_for_all import WaitForAllNode

__all__ = ["KINDS", "Node", "NodeKind", "kind_of"]

# The first that matches counts. An action is last, because it takes everything that is
# left. So an action that is new in Home Assistant works without a change here.
KINDS: tuple[type[NodeKind], ...] = (
    WaitForAllNode,
    TriggerNode,
    ConditionNode,
    StopNode,
    RepeatNode,
    VariablesNode,
    WaitNode,
    ActionNode,
)


def kind_of(config: Mapping[str, Any]) -> type[NodeKind]:
    """Return the type of a node with these settings."""
    return next(kind for kind in KINDS if kind.matches(config))
