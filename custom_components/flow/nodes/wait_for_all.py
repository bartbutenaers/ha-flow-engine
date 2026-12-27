"""The node where paths side by side join to one."""

from custom_components.flow.const import CONF_WAIT_FOR_ALL

from .base import NodeKind


class WaitForAllNode(NodeKind):
    """Waits until no other path of the run can still arrive, and then goes on once.

    The waiting is done in run.py, because only a run knows where all paths are.
    """

    name = "wait_for_all"
    keys = (CONF_WAIT_FOR_ALL,)
    merges = True
