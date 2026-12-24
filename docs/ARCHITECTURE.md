# How it works, and why

## Why an own engine

Home Assistant runs an automation as a tree: a list of steps, with lists inside.
In a flow a node can be reached along several paths, and that does not fit in a
tree. Editors that convert a flow to automation YAML lose information or produce
something unreadable. So the engine runs the graph itself, and leaves every single
trigger, condition and action to the helpers of Home Assistant.

Flows are not in the automation list. Entities of others in the `automation` domain
are removed when automations are reloaded, and the trace commands only accept
`automation` and `script`.

## The files

| File | Task |
|---|---|
| `config.py` | Reads `flows.yaml`, validates it, and works out the graph |
| `engine.py` | Runs flows. Knows nothing about entities |
| `entity.py` | `flow.*` entity: on and off, triggers, starting a run |
| `__init__.py` | Loading, reloading, Repairs, actions |
| `logbook.py` | Tells the logbook which flow did something |

## A run

- A run is a background task, so a flow that waits for an hour does not hold up the
  start of Home Assistant. Starting never waits for the end. A flow can therefore
  start itself with `flow.trigger` without a deadlock.
- Every path is a task in one `asyncio.TaskGroup`. An error in one cancels the rest.
- Every action node is a `Script` with one step. That brings delays, waits,
  responses and `continue_on_error` for free.
- `wait_for_all` uses the graph: a node is held while any other path, moving or
  waiting, can still reach it. Two of them in one loop would hold each other; then
  the one that was reached first goes on.

## Safeguards

A flow runs inside Home Assistant, so nothing here may block or stop it.

| Risk | Safeguard |
|---|---|
| Mistake or bug in one flow | Only that flow is left out, with an issue in Repairs |
| `flows.yaml` cannot be read | The integration still loads, so `flow.reload` works |
| Another integration is not ready yet | Flows that failed are tried again after the start |
| Flow keeps starting | Switched off after `RUNAWAY_STARTS` |
| Endless loop | Slowed down, and stopped after `max_steps` |
| Loop that keeps splitting | Stopped at `LIMIT_PATHS`. Without it, Home Assistant hung for 6 seconds |
| Action that does not stop | Left behind after `STOP_TIMEOUT` |
| Home Assistant keeps crashing or restarting | Flows are left out after `SHORT_STARTS` |

Not covered: running out of memory, or code of Home Assistant itself that blocks.

## Pitfalls

- Validation errors are `probatio.Invalid`. That is not a subclass of
  `voluptuous.Invalid`, so an `except` for the latter silently misses them.
- `continue_on_error` does not cover an action that does not exist. That is how
  Home Assistant works.
- Call `trace_clear()` before a node runs. Otherwise its trace ends up in that of
  the automation that started the flow, and `script_execution_get()` is stale.
- Unload scripts and conditions, or Home Assistant logs errors when they are
  cleaned up.
- When an entity is removed, do not write its state again: it would come back as
  switched off after a reload.

## Testing

`tests/run.py` starts `pytest`, because Home Assistant 2026.12 must be imported
before the plugins. The newest test tools were made for 2026.10, so `scripts/setup`
installs Home Assistant itself last, and `tests/run.py` and `tests/conftest.py` patch
two differences. Remove these when the test tools have caught up. For the same
reason `mock_restore_cache` does nothing.

`scripts/live_check` starts a real Home Assistant with flows that misbehave, crashes
it, and breaks the code. It found the loop that keeps splitting, which the tests had
missed.

## Not there yet

Traces of a run, and the editor in the sidebar: first to look at flows and traces,
then to change flows.
