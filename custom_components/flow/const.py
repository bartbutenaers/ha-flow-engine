"""Constants for the flow engine."""

import logging
from typing import TYPE_CHECKING

from homeassistant.util.hass_dict import HassKey

if TYPE_CHECKING:
    from .manager import FlowManager

DOMAIN = "flow"
LOGGER = logging.getLogger(__package__)
# The place of the FlowManager in `hass.data`, so that every file can get to it.
DATA_MANAGER: HassKey[FlowManager] = HassKey(DOMAIN)

PANEL_URL = "flows"
# An internal signal, with the id of a flow. The entity sends it when a run starts or
# ends. websocket_api.py passes it on to the panel, which then asks for the runs again.
SIGNAL_RUNS = f"{DOMAIN}_runs"

FLOWS_FILE = "flows.yaml"
EVENT_FLOW_TRIGGERED = "flow_triggered"
EVENT_FLOWS_RELOADED = "flows_reloaded"

CONF_FLOW = "flow"
CONF_LAYOUT = "layout"
CONF_INITIAL_STATE = "initial_state"
CONF_MAX = "max"
CONF_MAX_EXCEEDED = "max_exceeded"
CONF_MAX_STEPS = "max_steps"
CONF_NEXT = "next"
CONF_ON_ERROR = "on_error"
CONF_REPEAT = "repeat"
CONF_THEN = "then"
CONF_ELSE = "else"
CONF_STOP = "stop"
CONF_TRIGGER_VARIABLES = "trigger_variables"
CONF_VARIABLES = "variables"
CONF_WAIT_FOR_ALL = "wait_for_all"

MODE_SINGLE = "single"
MODE_RESTART = "restart"
MODE_QUEUED = "queued"
MODE_PARALLEL = "parallel"
MODES = [MODE_SINGLE, MODE_RESTART, MODE_QUEUED, MODE_PARALLEL]

DEFAULT_MAX = 10
# A run stops with an error after this many nodes, because it is most likely in an
# endless loop. A flow can set another number with `max_steps`.
DEFAULT_MAX_STEPS = 1000
# The highest that flows.yaml may set for `max` and `max_steps`. Otherwise a typo could
# let one flow use up all memory or time.
LIMIT_MAX = 100
LIMIT_MAX_STEPS = 100_000
# How many paths one run may have at the same time. A loop that also splits would keep
# adding paths, until Home Assistant stands still.
LIMIT_PATHS = 100

# A flow that starts this often within this many seconds is switched off. It most likely
# starts itself, and would keep Home Assistant busy forever.
RUNAWAY_STARTS = 100
RUNAWAY_SECONDS = 10

# Against a flow that makes Home Assistant crash at every start. A start is short when
# Home Assistant runs for less than STABLE_AFTER seconds. After SHORT_STARTS of those in
# a row, the next start leaves all flows out, so people can repair it.
SHORT_STARTS = 3
STABLE_AFTER = 120

# How many runs the panel can show of every flow, and how many steps of each run. Only
# kept in memory, so it is gone after a restart.
STORED_RUNS = 10
STORED_STEPS = 250
# The same for triggers that fired while the conditions behind them said no. Counted
# apart, or a trigger that fires often would push out the real runs.
STORED_REFUSALS = 5

# Seconds to wait for a flow that is loading, or a run that is stopping. After that we
# go on without it, because Home Assistant can be waiting for us.
LOAD_TIMEOUT = 30
STOP_TIMEOUT = 5

ATTR_NODE = "node"
ATTR_SOURCE = "source"
ATTR_LAST_TRIGGERED = "last_triggered"
ATTR_MODE = "mode"
ATTR_CURRENT = "current"
