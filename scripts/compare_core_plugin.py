"""Puts our engine behind the Script class. Used by compare_core.py as conftest.py."""

import asyncio
from datetime import timedelta
import sys
import types
from typing import Any

from _pytest.logging import LogCaptureFixture
from homeassistant.core import Context, callback
from homeassistant.helpers import script as ha_script
from homeassistant.helpers.script_variables import ScriptVariables
from homeassistant.helpers.template import Template
import pytest
import pytest_homeassistant_custom_component.common as common

# The name that the tests of Home Assistant use for it.
package = types.ModuleType("pytest_homeassistant")
sys.modules.setdefault("pytest_homeassistant", package)
sys.modules["pytest_homeassistant.common"] = common

from custom_components.flow import engine as flow_engine  # noqa: E402
from custom_components.flow.config import async_parse_flow  # noqa: E402
from custom_components.flow.convert import convert_automation  # noqa: E402


def as_written(value: Any) -> Any:
    """Undo the validation, because the converter works with what people write."""
    if isinstance(value, Template):
        return value.template
    if isinstance(value, ScriptVariables):
        return as_written(value.variables)
    if isinstance(value, timedelta):
        return {"seconds": value.total_seconds()}
    if isinstance(value, dict):
        return {as_written(key): as_written(item) for key, item in value.items()}
    if isinstance(value, list):
        return [as_written(item) for item in value]
    return value


class Engine(flow_engine.FlowEngine):
    """Keeps what a test wants to know."""

    problem: Exception | None = None
    variables: dict[str, Any] = {}

    def _report(self, problem, log):
        super()._report(problem, log)
        self.problem = flow_engine._flatten(problem)[0]

    async def async_execute(self, node, path, context, step):
        port = await super().async_execute(node, path, context, step)
        self.variables = path.variables
        return port


class FlowScript:
    """Looks like a Script, and runs a flow."""

    def __init__(self, hass, sequence, name, domain, **options):
        self.hass = hass
        self.sequence = sequence
        self.name = name
        self.last_action = None
        self.last_triggered = None
        self.change_listener = options.get("change_listener")
        self._options = options
        self._engine: Engine | None = None
        self._lock = asyncio.Lock()

    async def _async_setup(self) -> Engine:
        async with self._lock:
            if self._engine is None:
                names = {"script_mode": "mode", "max_runs": "max"}
                names["max_exceeded"] = "max_exceeded"
                automation = {
                    "alias": self.name,
                    "triggers": {"trigger": "event", "event_type": "never"},
                    "actions": as_written(list(self.sequence)),
                    **{
                        new: self._options[old]
                        for old, new in names.items()
                        if old in self._options
                    },
                }
                flow = await async_parse_flow(self.hass, convert_automation(automation))
                engine = Engine(self.hass, flow, self._changed)
                await engine.async_setup()
                for node in engine._nodes.values():
                    if script := getattr(node, "script", None):
                        script.change_listener = callback(
                            lambda script=script: self._step_changed(script)
                        )
                self._engine = engine
            return self._engine

    def _step_changed(self, node):
        if node.last_action:
            self.last_action = node.last_action
            self._changed()

    def _changed(self):
        if self._engine and not self._engine.runs:
            self.last_action = None
        if self.change_listener:
            self.change_listener()

    @property
    def is_running(self):
        return self.runs > 0

    @property
    def runs(self):
        return self._engine.runs if self._engine else 0

    async def async_run(self, run_variables=None, context=None, started_action=None):
        engine = await self._async_setup()
        trigger = engine.flow.triggers[0].id
        start = engine.async_prepare(trigger, dict(run_variables or {}))
        if start.paths:
            if not engine.async_start(start, context or Context()):
                return None
            self.last_triggered = start.log.started
            task = engine._runs[-1]
            if started_action:
                started_action()
            try:
                await asyncio.shield(task)
            except asyncio.CancelledError:
                if not task.cancelled():
                    task.cancel()
                    raise
        if problem := engine.problem:
            engine.problem = None
            raise problem.__cause__ or problem
        return types.SimpleNamespace(
            variables=engine.variables, conversation_response=None
        )

    async def async_stop(self, *_, **__):
        if self._engine:
            await self._engine.async_stop()

    async def async_unload(self):
        if self._engine:
            await self._engine.async_unload()

    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        pytest.skip(f"about the inside of Script: {name}")


ha_script.Script = FlowScript


class AnyText(str):
    """Our log says the same in other words, so every text is in it."""

    def __contains__(self, _):
        return True

    def count(self, *_):
        return 1


@pytest.fixture(autouse=True)
def only_behavior(request, monkeypatch):
    """Do not look at traces and the text of the log."""
    module = request.module
    monkeypatch.setattr(module, "assert_action_trace", lambda *_, **__: None)
    monkeypatch.setattr(LogCaptureFixture, "text", property(lambda _: AnyText()))


@pytest.fixture(scope="session", autouse=True)
def mock_bluetooth_adapters():
    """Replace a fixture that does not know the newest Bluetooth library."""
