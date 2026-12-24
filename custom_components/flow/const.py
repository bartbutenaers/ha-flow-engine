"""Constants for the flow engine."""

import logging

DOMAIN = "flow"
LOGGER = logging.getLogger(__package__)

FLOWS_FILE = "flows.yaml"
EVENT_FLOW_TRIGGERED = "flow_triggered"

CONF_FLOW = "flow"
CONF_LAYOUT = "layout"
CONF_MAX = "max"
CONF_MAX_STEPS = "max_steps"
CONF_NEXT = "next"
CONF_THEN = "then"
CONF_ELSE = "else"
CONF_STOP = "stop"
CONF_WAIT_FOR_ALL = "wait_for_all"

MODE_SINGLE = "single"
MODE_RESTART = "restart"
MODE_QUEUED = "queued"
MODE_PARALLEL = "parallel"
MODES = [MODE_SINGLE, MODE_RESTART, MODE_QUEUED, MODE_PARALLEL]

DEFAULT_MAX = 10
# Safety net against endless loops, counted per run.
DEFAULT_MAX_STEPS = 1000

ATTR_NODE = "node"
ATTR_SOURCE = "source"
ATTR_LAST_TRIGGERED = "last_triggered"
ATTR_MODE = "mode"
ATTR_CURRENT = "current"
