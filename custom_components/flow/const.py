"""Constants for the flow engine."""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING

from homeassistant.util.hass_dict import HassKey

if TYPE_CHECKING:
    from . import FlowManager

DOMAIN = "flow"
LOGGER = logging.getLogger(__package__)
DATA_MANAGER: HassKey[FlowManager] = HassKey(DOMAIN)

PANEL_URL = "flows"

FLOWS_FILE = "flows.yaml"
EVENT_FLOW_TRIGGERED = "flow_triggered"
EVENT_FLOWS_RELOADED = "flows_reloaded"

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

# What is remembered of every flow, in memory.
STORED_RUNS = 10
STORED_STEPS = 250

# How long to wait for something that does not want to load or stop.
LOAD_TIMEOUT = 30
STOP_TIMEOUT = 5

ATTR_NODE = "node"
ATTR_SOURCE = "source"
ATTR_LAST_TRIGGERED = "last_triggered"
ATTR_MODE = "mode"
ATTR_CURRENT = "current"
