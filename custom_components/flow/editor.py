"""Change the connections and places of a flow in flows.yaml.

Only the lines they are on are written again. All other text stays as somebody wrote
it, with comments and ``!secret``.
"""

from __future__ import annotations

from collections.abc import Mapping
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


def change_flow(
    flow: FlowConfig,
    links: Mapping[str, Mapping[str, list[str]]],
    layout: Mapping[str, list[int]] | None,
) -> dict[str, Any]:
    """Return the settings of a flow with other connections, and other places."""
    if set(links) != set(flow.nodes):
        raise HomeAssistantError("The flow has other nodes by now")
    nodes = dict(flow.raw[CONF_FLOW])
    for node in flow.nodes.values():
        settings = dict(nodes[node.key])
        for key in LINKS:
            targets = links[node.id].get(key, [])
            if targets == node.links.get(key, []):
                # Leave it as it was written, such as a list with one node.
                continue
            settings.pop(key, None)
            if targets:
                settings[key] = targets[0] if len(targets) == 1 else targets
        nodes[node.key] = settings
    result = {**flow.raw, CONF_FLOW: nodes}
    if layout is not None:
        result[CONF_LAYOUT] = dict(layout)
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
        # One by one, because the first moves the text that the second looks for.
        for find_edits in (_link_edits, _layout_edits):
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


def _link_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[_Edit]:
    """Return where to write other connections."""
    edits: list[_Edit] = []
    nodes = next(value for key, value in item.value if key.value == CONF_FLOW)
    settings = zip(old[CONF_FLOW].values(), new[CONF_FLOW].values(), strict=True)
    for (_, node), (before, after) in zip(nodes.value, settings, strict=True):
        changes = {
            key: _targets(after[key]) if key in after else None
            for key in LINKS
            if before.get(key) != after.get(key)
        }
        if changes:
            edits += _mapping_edits(text, node, changes)
    return edits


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
