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
# Ceilings for what flows.yaml may ask.
LIMIT_MAX = 100
LIMIT_MAX_STEPS = 100_000
# Paths of one run that move at the same time. A loop that keeps splitting would
# otherwise block Home Assistant.
LIMIT_PATHS = 100

# A flow that starts this often within this many seconds is switched off.
RUNAWAY_STARTS = 100
RUNAWAY_SECONDS = 10

# After this many starts of Home Assistant in a row that did not last, the next
# one leaves the flows out.
SHORT_STARTS = 3
STABLE_AFTER = 120

# How long to wait for something that does not want to load or stop.
LOAD_TIMEOUT = 30
STOP_TIMEOUT = 5

ATTR_NODE = "node"
ATTR_SOURCE = "source"
ATTR_LAST_TRIGGERED = "last_triggered"
ATTR_MODE = "mode"
ATTR_CURRENT = "current"
