"""The place where paths come together."""

from custom_components.flow.const import CONF_WAIT_FOR_ALL

from .base import NodeKind


class WaitForAllNode(NodeKind):
    """Goes on once, when no other path can arrive anymore. See `run.py`."""

    name = "wait_for_all"
    keys = (CONF_WAIT_FOR_ALL,)
    merges = True
