"""Change a flow in flows.yaml.

Only the settings that changed are written again. All other text stays as somebody
wrote it, with comments and ``!secret``.
"""

from collections.abc import Mapping
from hashlib import sha256
import json
from pathlib import Path
from typing import Any

from homeassistant.const import CONF_ALIAS, CONF_ID
from homeassistant.util import slugify, yaml as yaml_util
import yaml

from .config import LINKS, FlowConfig
from .const import CONF_FLOW, CONF_LAYOUT, DOMAIN, FLOWS_FILE
from .errors import FlowEditError
from .flows_file import append_flow, load_flows_file, to_yaml, write_flows
from .secret_guard import refuse_secrets
from .yaml_text import (
    Edit,
    apply,
    column_of,
    is_elsewhere,
    item_text,
    key_text,
    mapping_edits,
    parse,
    without_item,
)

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
    """Return the properties. Refuses the id and the nodes, which are changed elsewhere."""
    if found := _FIXED & set(properties):
        raise FlowEditError("not_a_property", names=", ".join(sorted(found)))
    return properties


def settings_of(node: Mapping[str, Any]) -> dict[str, Any]:
    """Return only the settings of a node, without its connections."""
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
        raise FlowEditError("link_in_settings", node=node_id, key=found[0])
    for key in LINKS:
        targets = change["links"].get(key, [])
        if targets == links.get(key, []):
            # Not changed, so keep it as somebody wrote it. That can be a list with only
            # one node in it.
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
        # Add the places in a second step, because that writes every place on one line.
        # That is easier to read.
        save_flow(config_dir, first, flow)


def save_flow(config_dir: str, old: dict[str, Any], new: dict[str, Any] | None) -> None:
    """Write the changes of a flow to flows.yaml, or take it out with nothing.

    Runs in the executor.
    """
    present = load_flows_file(config_dir)
    if old not in present:
        raise FlowEditError("file_changed", file=FLOWS_FILE)
    index = present.index(old)
    text = (Path(config_dir) / FLOWS_FILE).read_text(encoding="utf-8")
    try:
        if new is None:
            text = without_item(text, parse(text), index)
        else:
            text = _changed_text(text, index, old, new)
    except (AttributeError, IndexError, TypeError, ValueError, yaml.YAMLError) as err:
        # Such as a part that is in another file.
        raise FlowEditError("file_too_special", file=FLOWS_FILE) from err
    changed = [new] if new else []
    write_flows(config_dir, text, [*present[:index], *changed, *present[index + 1 :]])


def _changed_text(
    text: str, index: int, old: dict[str, Any], new: dict[str, Any]
) -> str:
    """Return the text of the file with the changes of one flow."""
    # One by one, and look again every time, because each change moves the text after it.
    for find_edits in _STEPS:
        edits = find_edits(text, parse(text).value[index], old, new)
        text = apply(text, edits)
    return text


def flow_text(config_dir: str, old: dict[str, Any] | None, new: dict[str, Any]) -> str:
    """Return how a flow is written in flows.yaml, or will be after saving.

    Nothing is written. Without an old one it is a new flow. Runs in the executor.
    """
    if old is None:
        before = ""
        old = {key: value for key, value in new.items() if key != CONF_LAYOUT}
        text, index = to_yaml(old), 0
    else:
        present = load_flows_file(config_dir)
        if old not in present:
            raise FlowEditError("file_changed", file=FLOWS_FILE)
        index = present.index(old)
        before = text = (Path(config_dir) / FLOWS_FILE).read_text(encoding="utf-8")
    try:
        text = _changed_text(text, index, old, new)
        result = item_text(text, parse(text), index)
    except (AttributeError, IndexError, TypeError, ValueError, yaml.YAMLError) as err:
        raise FlowEditError("file_too_special", file=FLOWS_FILE) from err
    # The same as when saving: a copied node must not show a password.
    refuse_secrets(config_dir, before, text)
    return result


def _nodes_of(item: yaml.Node) -> yaml.Node:
    """Return where the nodes of a flow are."""
    return next(value for key, value in item.value if key.value == CONF_FLOW)


def _setting_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[Edit]:
    """Return the changes in the text for nodes that have other settings now."""
    edits: list[Edit] = []
    pairs = zip(_nodes_of(item).value, old[CONF_FLOW].items(), strict=True)
    for (_, node), (node_key, before) in pairs:
        after = new[CONF_FLOW].get(node_key, before)
        if changes := _changes(node, before, after, node_key):
            edits += mapping_edits(text, node, changes)
    return edits


def _property_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[Edit]:
    """Return the changes in the text for the properties of the flow.

    New ones go above the nodes. Below a long list of nodes nobody would find them.
    """
    changes = _changes(item, properties_of(old), properties_of(new))
    return mapping_edits(text, item, changes, CONF_FLOW) if changes else []


def _changes(
    mapping: yaml.Node,
    before: Mapping[str, Any],
    after: Mapping[str, Any],
    node_id: str | None = None,
) -> dict[str, str | None]:
    """Return the new text for every key that is different. None means: remove it."""
    changes = {
        key: _value(key, after[key], mapping) if key in after else None
        for key in {**before, **after}
        if key not in before or key not in after or before[key] != after[key]
    }
    for key, value in mapping.value:
        if changes.get(key.value) and is_elsewhere(value):
            # Written here, a secret would become readable.
            values = {"key": key.value, "file": FLOWS_FILE}
            if node_id is None:
                raise FlowEditError("property_elsewhere", **values)
            raise FlowEditError("node_setting_elsewhere", node=node_id, **values)
    return changes


def _added_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[Edit]:
    """Return the changes in the text for nodes that were added."""
    nodes = _nodes_of(item)
    added: dict[str, str | None] = {}
    for node_id, settings in new[CONF_FLOW].items():
        if node_id in old[CONF_FLOW]:
            continue
        lines = [
            f"{key_text(key)}:{_value(key, value, nodes, 2)}"
            for key, value in settings.items()
        ]
        added[key_text(node_id)] = _inside(lines, nodes)
    return mapping_edits(text, nodes, added) if added else []


def _removed_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[Edit]:
    """Return the changes in the text for nodes that were removed."""
    removed: dict[str, str | None] = {
        str(key): None for key in old[CONF_FLOW] if key not in new[CONF_FLOW]
    }
    return mapping_edits(text, _nodes_of(item), removed) if removed else []


def _layout_edits(
    text: str, item: yaml.Node, old: dict[str, Any], new: dict[str, Any]
) -> list[Edit]:
    """Return the changes in the text for where the nodes are drawn."""
    if old.get(CONF_LAYOUT) == new.get(CONF_LAYOUT):
        return []
    places = new[CONF_LAYOUT].items()
    lines = [f"{key_text(key)}: [{x}, {y}]" for key, (x, y) in places]
    return mapping_edits(text, item, {CONF_LAYOUT: _inside(lines, item)})


def _inside(lines: list[str], mapping: yaml.Node) -> str:
    """Return lines as the value of a key, in the style of the text around it."""
    if mapping.flow_style:
        return f" {{{', '.join(lines)}}}"
    start = f"\n{' ' * (column_of(mapping) + 2)}"
    return start + start.join(lines)


def _targets(value: str | list[str]) -> str:
    """Return what a connection key leads to as YAML."""
    if isinstance(value, str):
        return f" {key_text(value)}"
    return f" [{', '.join(map(key_text, value))}]"


def _value(key: str, value: Any, mapping: yaml.Node, deeper: int = 0) -> str:
    """Return what comes after a key, in the style of the text around it."""
    if key in LINKS:
        return _targets(value)
    if mapping.flow_style:
        return f" {json.dumps(value, ensure_ascii=False)}"
    lines = yaml_util.dump({key: value}).rstrip("\n").split("\n")
    lines[0] = lines[0].removeprefix(f"{key}:")
    indent = " " * (column_of(mapping) + deeper)
    return "\n".join([lines[0], *(f"{indent}{line}" for line in lines[1:])])


# The changes are made in this order. New nodes are written before old ones are taken
# out, because there has to be a node left to see how the text is indented.
_STEPS = (
    _property_edits,
    _setting_edits,
    _added_edits,
    _removed_edits,
    _layout_edits,
)
