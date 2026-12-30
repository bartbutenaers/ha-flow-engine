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
| `nodes/` | One file per type of node: its settings, its connections, and running it |
| `config.py` | Validates a flow, and works out the graph |
| `engine.py` | Runs flows. Knows nothing about entities or types of nodes |
| `run.py`, `path.py` | One run, and one path through it |
| `run_log.py` | Remembers the last runs, in memory |
| `manager.py` | Loads and reloads the flows, and reports problems in Repairs |
| `entity.py` | `flow.*` entity: on and off, triggers, starting a run |
| `__init__.py` | Setting up the integration, and its actions |
| `convert/` | Turns a classic automation into a flow, with one file per keyword |
| `importer.py` | Lists the automations, and adds one to `flows.yaml` |
| `flows_file.py`, `yaml_text.py` | Read and write `flows.yaml`, and change only a part of its text |
| `secret_guard.py` | Refuses to write the value of a secret |
| `editor.py` | Adds, changes and removes flows for the panel |
| `logbook.py` | Tells the logbook which flow did something |
| `brand/` | The logo that Home Assistant shows for the integration. `icon.svg` is the source |
| `websocket_api.py` | The commands for the panel, such as `flow/list` and `flow/save`. Administrators only |
| `panel.py` | Puts the panel in the sidebar |
| `frontend/` | The panel after building |

The source of the panel is in `frontend/src` at the top:

| Folder | Task |
|---|---|
| `nodes/` | One file per type of node: icon, connections, sentences, and how to edit it |
| `actions/` | What a button with a shortcut is, and the row that shows them |
| `values/` | What can be clicked on a node: reading, showing and changing one setting |
| `cards/` | What a block next to the drawing is, and the column that shows them |
| `pages/` | The list, one flow, and adding an automation |
| `canvas/` | The drawing, with moving, zooming and connecting |
| `layout/` | Where nodes and lines go. Only sums |
| `edit/` | The draft of a flow and saving it, with its buttons, cards, changes and properties |
| `view/` | The last runs, and what happened at a node, with its buttons and cards |
| `strings/` | One file per language |
| `ui/` | Icons and styles that more parts use |

## Adding something

Everything that differs per type or keyword is in one file for it. The rest goes through a
list and does not know which ones there are. So something new cannot break the others.

**A trigger, condition or action that is new in Home Assistant** needs nothing. Its
settings go to Home Assistant as they are, also in the converter and the editor.

**A better sentence for a trigger or condition in the panel:** a line in
`frontend/src/nodes/keywords.ts`.

**A keyword with steps inside, for the converter:**

1. A file in `convert/steps/`, with one function that adds nodes and returns the loose ends.
2. A line in `STEPS` in `convert/steps/__init__.py`.
3. A case in `tests/classic.yaml`, which is played in both engines.
4. If it cannot be a node: its name in `_TREES` in `nodes/action.py`, and in `TREES` in
   `nodes/action.ts`.

**A property of an automation**, next to `mode` and `max`: `_SETTINGS` in
`convert/__init__.py`, and `_FLOW_SCHEMA` in `config.py`. The converter refuses what it does
not know, because leaving it out could change what an automation does.

**Something in the panel** is a file, and a line in the `index.ts` next to it. The line also
decides the order:

| What | Where |
|---|---|
| A button in the toolbar, with its shortcut | `edit/actions/` |
| A button elsewhere | `view/actions/`, `canvas/actions/`, `pages/list-actions/` |
| A block next to the drawing | `edit/cards/`, `view/cards/` |
| A change to a flow, such as pasting | `edit/changes/`, which has no list |
| A property of a flow in the form | `edit/properties/` |
| Something to do by dragging | `canvas/gestures/` |
| Something on or behind the drawing that people can hide, such as the minimap or the grid | `canvas/overlays/`, which also gives it a button |
| A screen | `pages/` |
| Something to try in a real browser | `frontend/browser/checks/`, next to `src` |

They all get one `context` with what they can use, such as the chosen nodes. An action says
when it is enabled and what it does, or which `menu` it opens. The button, the shortcut and
the tooltip come from that.
Do not use a shortcut that the browser keeps for itself, such as Ctrl+Shift+T, because the
page never gets it.

**A type of node:**

1. A class in `custom_components/flow/nodes/`, and a line in `KINDS` there.
2. An object in `frontend/src/nodes/`, and a line in `KINDS` there. With `values` it has
   settings to click on the node itself. Its name goes in
   `NodeType` in `types.ts`, and its label in `strings/`.
3. Examples in `tests/node_types.json`. Both sides are tested with it, and a type without
   an example fails.
4. `docs/FORMAT.md`, after the owner agreed.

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

## What is remembered of a run

The last `STORED_RUNS` runs of a flow, with per visited node the time, the outcome and
what the trace helpers of Home Assistant noted, such as the value that a condition
measured. Of a run with many steps only the last `STORED_STEPS` are kept; the counts and
the connections that were followed are for all of it. It is gone after a restart, and
when the flow changes, because the nodes may be different then.

Noting things may never make a run fail, so everything in there is cut short and turned
into plain values, and errors are swallowed.

## Errors

An error is a key, such as `no_trigger`, with its text under `exceptions` in the
translations. The log is in English, Repairs in the language of the system, and the panel in
that of the person. `describe` in `errors.py` sends all that is needed for it. What Home
Assistant itself says about a wrong setting has no translation, so that part stays English.
In those texts, put a value between double quotes: `hassfest` refuses single ones.

## The panel

- It uses Lit and the colors of the theme. It does not use the components of the Home
  Assistant frontend, because those are not made for use from outside and load at
  different moments. In the frontend itself they would replace the own switch and
  buttons.
- `ui/flow-side.ts` is the sidebar of every page with a drawing, and `ui/flow-frame.ts` the panel
  in it. They copy how the sidebar of the automation editor looks and feels.
- `layout/` puts the nodes in layers, without a library. `explain.ts` and `nodes/` turn a
  step into a sentence. They know nothing about the screen, so they are tested without a browser.
- `layout/arrange.ts` gives every node the average place of its neighbors, and after that
  `straighten.ts` puts nodes that just follow each other on one row.
- `layout/wires/` finds a way for every connection, level or upright only. `grid.ts` makes
  lanes along the sides of all nodes and says what each part costs: a lot through a node or
  on top of another wire, a bit more around the outside. `search.ts` takes the cheapest
  way. So a wire back goes between the nodes as long as there is room. All wires to a node
  end at its one input, so wires to the same node may join, but only just before it. Nothing is
  forbidden, because then there would be no way when nodes are against each other. This runs
  on every step while somebody moves a node, so there is a test for the time. Hundreds of nodes with
  two or more wires each still take seconds.
- `pages/flow-together.ts` shows several flows on one drawing. `layout/together.ts` draws
  each flow as if it is alone and puts the results below each other, so a flow looks the same
  as on its own page. Which flows are shown is only in the address: it is a way to look, and
  what a flow does never depends on it. Nodes can only be changed on the page of one flow.
- `GRID` in `layout/snap.ts` is the grid that people see, that moved nodes snap to, and that
  arranged nodes are on. The room between rows and columns has to fit it, or two nodes next
  to each other end up closer than there is room for wires.
- `flow/subscribe` tells when a run starts or ends, and then the panel gets the runs
  again. During a run it asks every second.
- The panel is optional: flows also run without the frontend, or when it breaks.

## Editing

The panel gets the full settings with `flow/config`, because `flow/list` shortens them.
It keeps a draft and sends all nodes and places at once with `flow/save`.
`flow-canvas.ts` only tells what the person did. `flow-view.ts` passes that to the session in
`edit/session.ts`, which holds the draft and saves it. `edit/changes/` has the changes.

The settings of a node, and the dialog to add one, are those of Home Assistant itself.
`flow-settings.ts` shows them with `ha-selector`, which blueprints use too. So everything
that Home Assistant can edit works here, now and later. Some things look inside those
elements: opening the settings at once, and leaving out what is only for a list, such as the
arrow, the handle and the button for one more. `ui/flow-frame.ts` around it has the title, and
looks like the sidebar of the automation editor. The menu of Home Assistant is moved to the
corner of that frame. When this stops working after an update, people see the row of Home
Assistant, and everything still works. We cannot use that sidebar itself, because it is only
loaded with the automation editor.

Home Assistant only opens its dialog to add something from a button in its own editor. So
`flow-adder.ts` has those buttons where nobody sees them, and + in our toolbar presses them.
When an update takes that button away, + says so, and only our own types can be added.

Every node looks the same, whatever its type and also when nobody is editing: its name, a line
that says what it does, and its most important values. That line is what Home Assistant calls
this kind of node (`title.ts`), or what happened there in the run that is shown.
`canvas/pills.ts` draws it.

While editing, the values are buttons. A click opens a small window (`canvas/flow-value.ts`)
with only that setting, in a field of Home Assistant. Which ones there are is up to the type of
node, with `values` in its file. For actions, and for newer triggers and conditions such as
`light.turned_on`, the names and fields are those of Home Assistant, so they work for every
integration. It has them in `hass.services`, and in `trigger_platforms/subscribe` and
`condition_platforms/subscribe`. The older keywords, such as `state`, are in
`nodes/keyword-values.ts`, with words of our own. So are the steps that are no action of an
integration, such as an event or a scene, in `nodes/step-values.ts`. What a device can do has a
sentence of its integration, see `values/device.ts`.

A click on the title of a node opens the same window, to change its name (`values/name.ts`).
A node keeps its size, so it shows two values and how many more there are. On a phone
they cannot be clicked, because they would be too small. The sidebar always has all settings.

A new flow is an empty draft without an id. `flow/create` gives it one, made from its
name. After that the id never changes, also not with the name. `flow/delete` removes a
flow from the file and forgets its entity. The form with the name, mode and other
properties leaves out what is the default, see `edit/properties/`.

What has steps inside it, such as `choose`, is refused when somebody adds it. That is what
the connections are for.

People also write `flows.yaml` by hand, so `editor.py` only writes the settings that
changed again. PyYAML tells where those are. Comments and `!secret` stay. A comment
inside a setting that is written again is lost, and so are those inside a node that is
removed.

`flow/yaml` gives that text to the panel without writing anything, also for changes that are
not saved yet. It makes them in the same way as `flow/save`, so what people see is what they
get. A flow that cannot be loaded yet is fine there, but a readable `!secret` is refused.

Before anything is written:

- the flow with its changes is validated, as when it is loaded
- `version` must still be that of the loaded flow, and that must be what is in the file.
  Otherwise the change of somebody else would be lost
- a changed setting must not hold a `!secret`, because it would become readable. The same
  for a copy of a node, because the panel gets the real values. `secret_guard.py` checks
  that for everything that is written
- the new text is read back from a file next to it, and must hold exactly what is wanted.
  That also refuses what `editor.py` does not understand, such as `!include` or an alias

The flow is then loaded again, which stops its runs. It stays on or off. When only the
places changed it just goes on.

The panel knows the types and connections too, because a new node is not saved yet.
`tests/node_types.json` keeps both sides the same. `usual` in `edit/properties/` has to match
`_FLOW_SCHEMA` in `config.py`.
Saved places are only used on a wide screen, because a phone draws from top to bottom.

The toolbar follows the one that was made for the
[C.A.F.E.](https://github.com/FezVrasta/cafe-hass) flow editor. Copied nodes stay in the
memory of the page, not on the clipboard of the computer, because of those secrets.
Trying an action uses `execute_script` of Home Assistant. It runs outside the flow, so
variables of the flow are not there.

## Finding out what goes wrong

Both switches are those of Home Assistant, there is none of our own:

- **The engine**: Settings > Devices & services > Flow engine > Enable debug logging in the
  menu. The log then tells which flows were read, which trigger fired, which way every node
  took, and how the run ended. Runs have a short id, to tell them apart.
- **The panel**: Settings > Tools > Debug tools > Debug connection. The console of the
  browser then shows all messages to and from the server, and what `ui/debug.ts` adds.

People send their log to others, so ours only has names, never settings or values: those can
be a password. Debug connection does show the settings of nodes, so the console is not for
sharing. A new message is worth it when it says why something did or did not happen.

## Classic automations

The hope is that Home Assistant runs graphs one day, with classic YAML as another way
to write one. `convert/` shows that this works. A tree always fits in a graph; the
other way around it does not.

It walks through the steps and keeps the loose ends that the next step is tied to:

- `if` and `choose` become conditions, `parallel` becomes paths with a `wait_for_all`,
  and `repeat` becomes a connection back.
- A condition between the steps ends only the list it is in. Its `else` leads to what
  comes after that list.
- `until` is turned around with `not`. A condition that cannot be checked ends a loop in
  Home Assistant, and counts as no here, which would keep it going forever.

How we know that it does the same:

- `tests/classic.yaml` holds automations that are played in both engines.
- `scripts/compare_core` puts our engine in the place of the one of Home Assistant, and
  runs the script tests of Home Assistant itself. What fails and why is in
  `scripts/compare_core.txt`; anything else that fails is an error.

Not converted, and refused with a reason: `set_conversation_response`, a response of
`stop`, a template for `enabled`, and `continue_on_error` on a block. Small
differences that are left: when something fails in `parallel` the other paths stop at
once, `wait` is still known after a parallel block, and a variable that is set for the
first time inside a block is still known after it.

Adding one never touches the automation, and the flow starts switched off: both would
do the same twice. Values from `secrets.yaml` are never written to `flows.yaml`.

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

- With the `freezer` of the tests, `asyncio.sleep` with a real time never ends. Do not
  use it in a test that has to wait for a loop.

## Testing

`tests/run.py` starts `pytest`, because Home Assistant 2026.12 must be imported
before the plugins. The newest test tools were made for 2026.10, so `scripts/setup`
installs Home Assistant itself last, and `tests/run.py` and `tests/conftest.py` patch
two differences. Remove these when the test tools have caught up. For the same
reason `mock_restore_cache` does nothing.

`scripts/live_check` starts a real Home Assistant with flows that misbehave, crashes
it, and breaks the code. It found the loop that keeps splitting, which the tests had
missed.

`scripts/browser_check` starts a real Home Assistant too, and uses the panel in Chrome. Every
check is a file in `frontend/browser/checks/`, with a line in the list there. It works with
the flows in `frontend/browser/flows.yaml`. The tests in `frontend/test` do not need a
browser and run on every change, so put there what can be there.

## Not there yet

Copying a whole flow in the panel, and looking for one in a long list.
