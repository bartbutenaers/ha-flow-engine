"""Change a flow in flows.yaml.

Only the settings that changed are written again. All other text stays as somebody
wrote it, with comments and ``!secret``.
"""

from __future__ import annotations

from collections.abc import Mapping
from hashlib import sha256
import json
from pathlib import Path
from typing import Any

from homeassistant.const import CONF_ALIAS, CONF_ID
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import slugify
from homeassistant.util import yaml as yaml_util
import yaml

from .config import LINKS, FlowConfig, load_flows_file
from .const import CONF_FLOW, CONF_LAYOUT, DOMAIN, FLOWS_FILE
from .importer import append_flow, write_flows

# A piece of the text, from and to, and what comes there.
type _Edit = tuple[int, int, str]
type _Pair = tuple[yaml.Node, yaml.Node]


_FIXED = {CONF_ID, CONF_FLOW, CONF_LAYOUT}


def version_of(raw: Mapping[str, Any]) -> str:
    """Return something that changes when a flow does something else.

    By this, nobody can overwrite what another person did in the meantime.
    """
    settings = {key: value for key, value in raw.items() if key != CONF_LAYOUT}
    return sha256(repr(settings).encode()).hexdigest()


def properties_of(raw: Mapping[str, Any]) -> dict[str, Any]:
    """Return what somebody can set for a whole flow, such as its name and mode."""
    return {key: value for key, value in raw.items() if key not in _FIXED}


def new_flow(
    present: list[Any],
    nodes: Mapping[str, Mapping[str, Any]],
    properties: Mapping[str, Any],
    layout: Mapping[str, list[int]] | None,
) -> dict[str, Any]:
    """Return a flow that is not in the file yet, with an id of its own."""
    taken = {str(item.get(CONF_ID)) for item in present if isinstance(item, dict)}
    flow_id = base = slugify(str(properties.get(CONF_ALIAS) or DOMAIN))
    number = 2
    while flow_id in taken:
        flow_id = f"{base}_{number}"
        number += 1
    flow = {
        CONF_ID: flow_id,
        **_without_fixed(properties),
        CONF_FLOW: {
            key: _change_node(key, {}, {}, item) for key, item in nodes.items()
        },
    }
    if layout:
        flow[CONF_LAYOUT] = dict(layout)
    return flow


def _without_fixed(properties: Mapping[str, Any]) -> Mapping[str, Any]:
    """Check that nobody changes the id, or the nodes in another way."""
    if found := _FIXED & set(properties):
        raise HomeAssistantError(f"Not a property: {', '.join(sorted(found))}")
    return properties


def settings_of(node: Mapping[str, Any]) -> dict[str, Any]:
    """Return a node without its connections."""
    return {key: value for key, value in node.items() if key not in LINKS}


def change_flow(
    flow: FlowConfig,
    nodes: Mapping[str, Mapping[str, Any]],
    properties: Mapping[str, Any] | None,
    layout: Mapping[str, list[int]] | None,
) -> dict[str, Any]:
    """Return a flow with other nodes and properties. What is left out is gone."""
    old = flow.raw[CONF_FLOW]
    new = {
        node.key: _change_node(node.id, old[node.key], node.links, nodes[node.id])
        for node in flow.nodes.values()
        if node.id in nodes
    }
    for node_id, change in nodes.items():
        if node_id not in flow.nodes:
            new[node_id] = _change_node(node_id, {}, {}, change)
    result = {**flow.raw, CONF_FLOW: new}
    if properties is not None:
        fixed = {key: result[key] for key in result if key in _FIXED}
        result = {**_without_fixed(properties), **fixed}
    if layout is not None:
        result[CONF_LAYOUT] = dict(layout)
    return result


def _change_node(
    node_id: str,
    before: Mapping[str, Any],
    links: Mapping[str, list[str]],
    change: Mapping[str, Any],
) -> dict[str, Any]:
    """Return the settings and connections of one node."""
    result = dict(change.get("settings", settings_of(before)))
    if found := [key for key in LINKS if key in result]:
        raise HomeAssistantError(
            f"Node '{node_id}': draw a connection instead of writing '{found[0]}'"
        )
    for key in LINKS:
        targets = change["links"].get(key, [])
        if targets == links.get(key, []):
            # Leave it as it was written, such as a list with one node.
            if key in before:
                result[key] = before[key]
        elif targets:
            result[key] = targets[0] if len(targets) == 1 else targets
    return result


def create_flow(config_dir: str, flow: dict[str, Any]) -> None:
    """Add a new flow to flows.yaml. Runs in the executor."""
    first = {key: value for key, value in flow.items() if key != CONF_LAYOUT}
    append_flow(config_dir, first)
    if first != flow:
        # This writes every place on one line, which is easier to read.
        save_flow(config_dir, first, flow)


def save_flow(config_dir: str, old: dict[str, Any], new: dict[str, Any] | None) -> None:
    """Write the changes of a flow to flows.yaml, or take it out with nothing.

    Runs in the executor.
    """
    present = load_flows_file(config_dir)
    if old not in present:
        raise HomeAssistantError(f"{FLOWS_FILE} was changed, reload it first")
    index = present.index(old)
    text = (Path(config_dir) / FLOWS_FILE).read_text(encoding="utf-8")
    try:
        if new is None:
            text = _without_item(text, _parse(text), index)
        else:
            # One by one, because each moves the text that the next one looks for.
            for find_edits in _STEPS:
                edits = find_edits(text, _parse(text).value[index], old, new)
                # From the back, so the places of the other changes stay right.
                for start, end, piece in sorted(edits, reverse=True):
                    text = text[:start] + piece + text[end:]
    except (AttributeError, IndexError, TypeError, ValueError, yaml.YAMLError) as err:
        # Such as a part that is in another file.
        raise HomeAssistantError(
            f"{FLOWS_FILE} is written in a way that the panel cannot change"
        ) from err
    changed = [new] if new else []
    write_flows(config_dir, text, [*present[:index], *changed, *present[index + 1 :]])


def _parse(text: str) -> yaml.Node:
    """Return the structure of the text.

    Not with the loader of Home Assistant, because only this one tells exactly where
    everything is.
    """
    return yaml.compose(text, Loader=yaml.SafeLoader)


def _without_item(text: str, root: yaml.Node, index: int) -> str:
    """Return the text without one flow."""
    items = root.value
    if root.flow_style:
        kept = [item for item in items if item is not items[index]]
        inside = ", ".join(text[i.start_mark.index : _end(i)] for i in kept)
        return text[: items[0].start_mark.index] + inside + text[_end(items[-1]) :]
    start = text.rfind("\n", 0, items[index].start_mark.index) + 1
    if text[start : items[index].start_mark.index].strip() != "-":
        raise ValueError("Something else is on the same line")
    end = _end(items[index])
    # A block of text includes the end of its last line.
    rest = end if text[end - 1] == "\n" else _line_end(text, end) + 1
    return text[:start] + text[rest:]


def _nodes_of(item: yaml.Node) -> yaml.Node:
    """Return where the nodes of a flow are."""
    return next(value for key, value in item.value if key.value == CONF_FLOW)


def _setting_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[_Edit]:
    """Return where to write what changed inside the nodes."""
    edits: list[_Edit] = []
    pairs = zip(_nodes_of(item).value, old[CONF_FLOW].items(), strict=True)
    for (_, node), (node_key, before) in pairs:
        after = new[CONF_FLOW].get(node_key, before)
        if changes := _changes(node, before, after, f"Node '{node_key}'"):
            edits += _mapping_edits(text, node, changes)
    return edits


def _property_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[_Edit]:
    """Return where to write other properties. Above the nodes, to find them easily."""
    changes = _changes(item, properties_of(old), properties_of(new), "The flow")
    return _mapping_edits(text, item, changes, CONF_FLOW) if changes else []


def _changes(
    mapping: yaml.Node, before: Mapping[str, Any], after: Mapping[str, Any], name: str
) -> dict[str, str | None]:
    """Return the text for every key that is different, or nothing to remove it."""
    changes = {
        key: _value(key, after[key], mapping) if key in after else None
        for key in {**before, **after}
        if key not in before or key not in after or before[key] != after[key]
    }
    for key, value in mapping.value:
        if changes.get(key.value) and _is_elsewhere(value):
            # Written here, a secret would become readable.
            raise HomeAssistantError(
                f"{name}: '{key.value}' uses !secret or another file,"
                f" change it in {FLOWS_FILE}"
            )
    return changes


def _added_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[_Edit]:
    """Return where to write new nodes."""
    nodes = _nodes_of(item)
    added: dict[str, str | None] = {}
    for node_id, settings in new[CONF_FLOW].items():
        if node_id in old[CONF_FLOW]:
            continue
        if nodes.flow_style:
            inside = [f"{_id(k)}:{_value(k, v, nodes)}" for k, v in settings.items()]
            added[_id(node_id)] = f" {{{', '.join(inside)}}}"
        else:
            start = f"\n{' ' * (_column(nodes) + 2)}"
            inside = [f"{_id(k)}:{_value(k, v, nodes, 2)}" for k, v in settings.items()]
            added[_id(node_id)] = start + start.join(inside)
    return _mapping_edits(text, nodes, added) if added else []


def _removed_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[_Edit]:
    """Return which nodes to take out. Afterwards, so there is always one left."""
    removed: dict[str, str | None] = {
        str(key): None for key in old[CONF_FLOW] if key not in new[CONF_FLOW]
    }
    return _mapping_edits(text, _nodes_of(item), removed) if removed else []


def _layout_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[_Edit]:
    """Return where to write other places."""
    if old.get(CONF_LAYOUT) == new.get(CONF_LAYOUT):
        return []
    places = [f"{_id(key)}: [{x}, {y}]" for key, (x, y) in new[CONF_LAYOUT].items()]
    if item.flow_style:
        layout = f" {{{', '.join(places)}}}"
    else:
        start = f"\n{' ' * (_column(item) + 2)}"
        layout = start + start.join(places)
    return _mapping_edits(text, item, {CONF_LAYOUT: layout})


def _id(node_id: str) -> str:
    """Return a node id as YAML, in quotes if it looks like something else."""
    return node_id if yaml_util.parse_yaml(node_id) == node_id else f'"{node_id}"'


def _targets(value: str | list[str]) -> str:
    """Return what a connection key leads to as YAML."""
    if isinstance(value, str):
        return f" {_id(value)}"
    return f" [{', '.join(map(_id, value))}]"


def _value(key: str, value: Any, mapping: yaml.Node, deeper: int = 0) -> str:
    """Return what comes after a key, in the style of the text around it."""
    if key in LINKS:
        return _targets(value)
    if mapping.flow_style:
        return f" {json.dumps(value, ensure_ascii=False)}"
    lines = yaml_util.dump({key: value}).rstrip("\n").split("\n")
    lines[0] = lines[0].removeprefix(f"{key}:")
    indent = " " * (_column(mapping) + deeper)
    return "\n".join([lines[0], *(f"{indent}{line}" for line in lines[1:])])


def _is_elsewhere(node: yaml.Node) -> bool:
    """Return if a part of this is not written here, but in another file."""
    if node.tag.startswith("!"):
        return True
    if not isinstance(node, yaml.CollectionNode):
        return False
    return any(
        _is_elsewhere(part)
        for item in node.value
        for part in (item if isinstance(item, tuple) else (item,))
    )


def _column(mapping: yaml.Node) -> int:
    """Return how far the keys of a mapping are indented."""
    return int(mapping.value[0][0].start_mark.column)


def _end(node: yaml.Node) -> int:
    """Return where a value ends, without the comments and empty lines after it."""
    if isinstance(node, yaml.CollectionNode) and not node.flow_style:
        last = node.value[-1]
        return _end(last[1] if isinstance(last, tuple) else last)
    return int(node.end_mark.index)


def _mapping_edits(
    text: str,
    mapping: yaml.Node,
    changes: dict[str, str | None],
    before: str | None = None,
) -> list[_Edit]:
    """Return how to change, add or (with nothing) remove keys of a mapping.

    New keys come at the end, or in front of another key.
    """
    pairs: list[_Pair] = mapping.value
    kept = [pair for pair in pairs if changes.get(pair[0].value, "") is not None]
    present = {key.value for key, _ in pairs}
    added = [
        f"{key}:{value}"
        for key, value in changes.items()
        if value is not None and key not in present
    ]

    def piece(pair: _Pair) -> _Edit:
        key, value = pair
        start, end = key.start_mark.index, _end(value)
        if new := changes.get(key.value):
            return start, end, f"{key.value}:{new}"
        return start, end, text[start:end]

    if mapping.flow_style:
        # On one line the commas change too.
        inside = ", ".join([*(piece(pair)[2] for pair in kept), *added])
        return [(pairs[0][0].start_mark.index, _end(pairs[-1][1]), inside)]

    if not kept:
        # Something else altogether, such as a delay that was an action.
        start, end = pairs[0][0].start_mark.index, _end(pairs[-1][1])
        rest = "\n" if text[end - 1] == "\n" else ""
        return [(start, end, f"\n{' ' * _column(mapping)}".join(added) + rest)]

    edits = [piece(pair) for pair in kept if pair[0].value in changes]
    for key, value in pairs:
        if changes.get(key.value, "") is None:
            start = text.rfind("\n", 0, key.start_mark.index) + 1
            if text[start : key.start_mark.index].strip():
                raise ValueError("Something else is on the same line")
            edits.append((start, _line_end(text, _end(value)) + 1, ""))
    if added:
        names = [key.value for key, _ in kept]
        last = kept[names.index(before) - 1 if before in names[1:] else -1]
        indent = " " * _column(mapping)
        end = _end(last[1])
        if text[end - 1] == "\n":
            # A block of text includes the end of its last line.
            edits.append((end, end, "".join(f"{indent}{line}\n" for line in added)))
        else:
            end = _line_end(text, end)
            edits.append((end, end, "".join(f"\n{indent}{line}" for line in added)))
    return edits


def _line_end(text: str, start: int) -> int:
    """Return where the line ends."""
    end = text.find("\n", start)
    return len(text) if end < 0 else end


# In this order, so a flow never is without nodes in between.
_STEPS = (
    _property_edits,
    _setting_edits,
    _added_edits,
    _removed_edits,
    _layout_edits,
)
