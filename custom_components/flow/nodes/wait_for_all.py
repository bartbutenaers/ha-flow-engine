"""The place where paths come together."""

from __future__ import annotations

from ..const import CONF_WAIT_FOR_ALL
from .base import NodeKind


class WaitForAllNode(NodeKind):
    """Goes on once, when no other path can arrive anymore. See `run.py`."""

    name = "wait_for_all"
    keys = (CONF_WAIT_FOR_ALL,)
    merges = True
