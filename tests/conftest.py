"""Fixtures for the flow engine."""

import pytest


@pytest.fixture(autouse=True)
def _custom_integrations(enable_custom_integrations: None):
    """Let Home Assistant find the integration."""


@pytest.fixture(scope="session", autouse=True)
def mock_bluetooth_adapters():
    """Replace a fixture that does not know the newest Bluetooth library."""
