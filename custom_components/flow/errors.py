"""What can go wrong with a flow."""

from __future__ import annotations

from homeassistant.exceptions import HomeAssistantError


class FlowConfigError(HomeAssistantError):
    """A flow, or the file it is in, is not valid."""


class FlowError(HomeAssistantError):
    """A run cannot go on."""


class StopRun(Exception):
    """The whole run ends, without a problem."""
