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

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import yaml as yaml_util
import yaml

from .config import LINKS, FlowConfig, load_flows_file
from .const import CONF_FLOW, CONF_LAYOUT, FLOWS_FILE
from .importer import write_flows

# A piece of the text, from and to, and what comes there.
type _Edit = tuple[int, int, str]
type _Pair = tuple[yaml.Node, yaml.Node]


def version_of(raw: Mapping[str, Any]) -> str:
    """Return something that changes when a flow does something else.

    By this, nobody can overwrite what another person did in the meantime.
    """
    settings = {key: value for key, value in raw.items() if key != CONF_LAYOUT}
    return sha256(repr(settings).encode()).hexdigest()


def settings_of(node: Mapping[str, Any]) -> dict[str, Any]:
    """Return a node without its connections."""
    return {key: value for key, value in node.items() if key not in LINKS}


def change_flow(
    flow: FlowConfig,
    nodes: Mapping[str, Mapping[str, Any]],
    layout: Mapping[str, list[int]] | None,
) -> dict[str, Any]:
    """Return a flow with other nodes, and other places. Nodes left out are gone."""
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


def save_flow(config_dir: str, old: dict[str, Any], new: dict[str, Any]) -> None:
    """Write the changes of a flow to flows.yaml. Runs in the executor."""
    present = load_flows_file(config_dir)
    if old not in present:
        raise HomeAssistantError(f"{FLOWS_FILE} was changed, reload it first")
    index = present.index(old)
    text = (Path(config_dir) / FLOWS_FILE).read_text(encoding="utf-8")
    try:
        # Not the loader of Home Assistant, because only this one tells exactly
        # where everything is.
        # One by one, because each moves the text that the next one looks for.
        for find_edits in (_setting_edits, _added_edits, _removed_edits, _layout_edits):
            root = yaml.compose(text, Loader=yaml.SafeLoader)
            edits = find_edits(text, root.value[index], old, new)
            # From the back, so the places of the other changes stay right.
            for start, end, piece in sorted(edits, reverse=True):
                text = text[:start] + piece + text[end:]
    except (AttributeError, IndexError, TypeError, ValueError, yaml.YAMLError) as err:
        # Such as a part that is in another file.
        raise HomeAssistantError(
            f"{FLOWS_FILE} is written in a way that the panel cannot change"
        ) from err
    write_flows(config_dir, text, [*present[:index], new, *present[index + 1 :]])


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
        changes = {
            key: _value(key, after[key], node) if key in after else None
            for key in {**before, **after}
            if key not in before or key not in after or before[key] != after[key]
        }
        for key, value in node.value:
            if changes.get(key.value) and _is_elsewhere(value):
                # Written here, a secret would become readable.
                raise HomeAssistantError(
                    f"Node '{node_key}': '{key.value}' uses !secret or another file,"
                    f" change it in {FLOWS_FILE}"
                )
        if changes:
            edits += _mapping_edits(text, node, changes)
    return edits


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
    text: str, mapping: yaml.Node, changes: dict[str, str | None]
) -> list[_Edit]:
    """Return how to change, add or (with nothing) remove keys of a mapping."""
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
        last = "\n" if text[end - 1] == "\n" else ""
        return [(start, end, f"\n{' ' * _column(mapping)}".join(added) + last)]

    edits = [piece(pair) for pair in kept if pair[0].value in changes]
    for key, value in pairs:
        if changes.get(key.value, "") is None:
            start = text.rfind("\n", 0, key.start_mark.index) + 1
            if text[start : key.start_mark.index].strip():
                raise ValueError("Something else is on the same line")
            edits.append((start, _line_end(text, _end(value)) + 1, ""))
    if added:
        indent = " " * _column(mapping)
        end = _end(kept[-1][1])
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
