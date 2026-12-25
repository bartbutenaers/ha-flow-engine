"""Let everything go wrong in a real Home Assistant, in a temporary folder.

Every start is a process of its own. Home Assistant must keep running its own
automations, apart from the crashes that are caused on purpose.
"""

import asyncio
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time

COMPONENT = Path(__file__).resolve().parent.parent / "custom_components" / "flow"
# Seconds. With more than this, people notice that everything hangs.
MAX_DELAY = 0.25
# Tells a crash on purpose from any other problem.
CRASHED = 3

# A port of its own, so this also works next to scripts/develop.
CONFIGURATION = """
http: {server_port: 18123}
input_boolean: {a: , b: , plain: , proof: }
automation:
  - alias: Plain automation
    triggers: [{trigger: state, entity_id: input_boolean.plain, to: "on"}]
    actions:
      - {action: input_boolean.turn_on, target: {entity_id: input_boolean.proof}}
logger: {default: critical}
"""
FLOWS = """
- id: pingpong
  alias: Triggers itself
  mode: parallel
  flow:
    s: {trigger: state, entity_id: input_boolean.a, next: t}
    t: {action: input_boolean.toggle, target: {entity_id: input_boolean.a}}
- id: loop
  alias: Endless loop
  max_steps: 100000
  flow:
    s: {trigger: event, event_type: loop, next: t}
    t: {action: input_boolean.toggle, target: {entity_id: input_boolean.b}, next: t}
- id: split
  alias: Splitting loop
  max_steps: 100000
  flow:
    s: {trigger: event, event_type: split, next: t}
    t: {event: nothing, next: [t, u]}
    u: {event: nothing, next: t}
- {id: junk, alias: [1, 2], flow: 5}
- just text
- id: good
  alias: Good
  flow:
    s: {trigger: event, event_type: good, next: t}
    t: {event: good_done}
- id: crash
  alias: Crash
  flow:
    s: {trigger: homeassistant, event: start, next: t}
    t: {event: crash_now}
"""


def check(name, passed, extra=""):
    """Show a result, and stop when it is not good."""
    print("ok  " if passed else "FAIL", name, extra, flush=True)
    if not passed:
        os._exit(1)


async def run(config, mode):
    """Start Home Assistant once."""
    from homeassistant import bootstrap, runner
    from homeassistant.helpers import issue_registry as ir

    hass = await bootstrap.async_setup_hass(
        runner.RuntimeConfig(config_dir=config, skip_pip=False)
    )
    if mode == "crash":
        hass.bus.async_listen("crash_now", lambda event: os._exit(CRASHED))
    await hass.async_start()

    async def switch(state, name):
        await hass.services.async_call(
            "input_boolean",
            f"turn_{state}",
            {"entity_id": f"input_boolean.{name}"},
            blocking=True,
        )

    if mode == "misbehave":
        manager = hass.config_entries.flow
        result = await manager.async_init("flow", context={"source": "user"})
        await manager.async_configure(result["flow_id"], {})
        await asyncio.sleep(0.5)

        done = []
        hass.bus.async_listen("good_done", lambda event: done.append(1))
        delay = 0.0

        async def measure():
            nonlocal delay
            while True:
                before = time.perf_counter()
                await asyncio.sleep(0.01)
                delay = max(delay, time.perf_counter() - before - 0.01)

        measuring = asyncio.create_task(measure())
        await switch("on", "a")
        await asyncio.sleep(2)
        state = hass.states.get("flow.triggers_itself").state
        check("flow that triggers itself is off", state == "off")
        for event in ("loop", "split"):
            hass.bus.async_fire(event)
            await asyncio.sleep(2)
        hass.bus.async_fire("good")
        await asyncio.sleep(0.5)
        check("other flow still runs", bool(done))
        measuring.cancel()
        check("never blocked", delay < MAX_DELAY, f"(longest {delay * 1000:.0f} ms)")

    await switch("off", "plain")
    await switch("off", "proof")
    await switch("on", "plain")
    await asyncio.sleep(0.3)
    proof = hass.states.get("input_boolean.proof").state == "on"
    check(f"{mode}: plain automation runs", proof)
    if mode == "crash":
        issue = ir.async_get(hass).async_get_issue("flow", "safe_start")
        check("flows are left out after crashes", issue is not None)
    await hass.async_stop()


def main():
    """Go through all starts."""
    with tempfile.TemporaryDirectory() as folder:
        config = Path(folder)
        (config / "configuration.yaml").write_text(CONFIGURATION)
        (config / "flows.yaml").write_text(FLOWS)
        target = config / "custom_components" / "flow"
        shutil.copytree(COMPONENT, target)

        def start(mode):
            command = [sys.executable, __file__, mode, folder]
            process = subprocess.run(
                command, stderr=subprocess.DEVNULL, timeout=600, check=False
            )
            return process.returncode

        check("start with bad flows", start("misbehave") == 0)
        crashes = [start("crash") for _ in range(4)]
        check("three crashes, then a start", crashes == [CRASHED] * 3 + [0])
        with (target / "engine.py").open("a") as file:
            file.write("\nfrom homeassistant.core import does_not_exist\n")
        check("start with broken code", start("broken") == 0)


if __name__ == "__main__":
    if len(sys.argv) == 3:
        asyncio.run(run(sys.argv[2], sys.argv[1]))
    else:
        main()
