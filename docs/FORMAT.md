# The format of flows.yaml

`flows.yaml` sits next to `configuration.yaml` and holds a list of flows. See
[examples/flows.yaml](../examples/flows.yaml). The action `flow.reload` reads it
again; flows that did not change keep running.

## A flow

| Key | Meaning | Default |
|---|---|---|
| `id` | Unique, required, never changes | |
| `alias` | Name, also used for the entity id | the `id` |
| `description` | Free text | |
| `mode` | `single`, `restart`, `queued` or `parallel`, as in automations | `single` |
| `max` | Runs at the same time for `queued` and `parallel`, up to 100 | 10 |
| `max_exceeded` | How loud to log a refused run: a log level or `silent` | `warning` |
| `initial_state` | On or off after a restart | as it was |
| `trigger_variables` | Values for templates in triggers, as in automations | |
| `max_steps` | Nodes in one run before it is stopped, up to 100000 | 1000 |
| `flow` | The nodes, by node id. Required | |
| `layout` | Place of every node in the panel, as `node_id: [x, y]`. The panel writes it when a flow is edited on a wide screen. Without it, or when a node is missing, the panel arranges them itself. The engine ignores it | |

## A node

The key is the node id: lowercase letters, digits and `_`. YAML reads `on`, `off`,
`yes` and `no` as true or false, so those are refused.

The value is a plain trigger, condition or action of Home Assistant, plus where to
go from there:

| Node | Recognized by | Leads on with |
|---|---|---|
| Trigger | `trigger` | `next` |
| Condition | `condition`, `and`, `or`, `not` | `then`, `else` |
| Action, `delay` | anything else | `next`, `on_error` |
| Wait | `wait_for_trigger`, `wait_template` | `next`, `else` if it takes too long, `on_error` |
| Variables | `variables` | `next`, `on_error` |
| Repeat | `repeat` | `then` for every round, `else` when done |
| Merge | `wait_for_all` | `next` |
| Stop | `stop`, optionally with `error: true` | nothing |

- `next`, `then`, `else` and `on_error` hold one node id or a list. A list splits the path.
- A path without a next node ends. The run ends when all its paths did.
- Nothing can lead to a trigger. Loops are allowed.
- `if`, `choose`, `parallel` and `sequence` are refused: they hide a tree
  inside a node, which is what the connections are for.

## Repeating

Repeating while something is true is a condition with a connection back. The `repeat`
node is for what has to count. The last node of a round leads back to it:

```yaml
three_times:
  repeat:
    count: 3           # or for_each with a list, or nothing to only count
  then: blink          # every round
  else: finished       # when done
blink:
  action: light.toggle
  target:
    entity_id: light.hall
  next: three_times
```

In a round `repeat.index`, `repeat.first`, `repeat.last` and `repeat.item` exist, as in
automations. A path that comes back to an outer loop ends the loops inside it, also
halfway.

## What happens

- **Conditions right after a trigger** are checked before there is a run. If they say no
  and nothing follows, a run that is going on is left alone. This also goes for
  `variables` nodes.

- **Two paths reach the same node:** it runs twice, unless it is `wait_for_all`.
- **`wait_for_all`** goes on once no other path of this run can still arrive. A path
  that was cut off by a condition is not waited for. Variables are merged, and the
  value that was set last wins.
- **A condition that cannot be checked**, for example on a missing entity, counts as
  not met. An `if` in Home Assistant does the same.
- **An action that fails** takes `on_error`. Without that connection the whole run
  stops, other paths included. `continue_on_error: true` also works.
- **A wait that times out** takes `else`. Without that connection it goes on, or with
  `continue_on_timeout: false` stops the whole run.
- **`stop`** ends the whole run.
- **`enabled: false`** skips a node. A condition then counts as met.
- **`note`** is for people, as in an automation. The engine ignores it.
- **The trigger id** is the node id, unless the trigger has an `id`, so `condition: trigger` works with it.
- **Switching a flow off**, and a restart of Home Assistant, stops running flows.
