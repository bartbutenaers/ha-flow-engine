"""Changes a piece of YAML, and leaves all other text as somebody wrote it.

Reading a file and writing it again would be simpler, but loses all comments. So this
looks up where something is in the text, and replaces only that. It knows nothing about
flows.
"""

from homeassistant.util import yaml as yaml_util
import yaml

# One change: replace the text between two positions with other text.
type Edit = tuple[int, int, str]
type _Pair = tuple[yaml.Node, yaml.Node]


def parse(text: str) -> yaml.Node:
    """Return the structure of the text.

    Not with the loader of Home Assistant, because only this one tells exactly where
    everything is.
    """
    return yaml.compose(text, Loader=yaml.SafeLoader)


def apply(text: str, edits: list[Edit]) -> str:
    """Return the text after the changes."""
    # The last change first. Otherwise a change would move the text that the next ones
    # have to replace.
    for start, end, piece in sorted(edits, reverse=True):
        text = text[:start] + piece + text[end:]
    return text


def without_item(text: str, root: yaml.Node, index: int) -> str:
    """Return the text without one item of the list."""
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


def item_text(text: str, root: yaml.Node, index: int) -> str:
    """Return the text of one item of the list, with the comments that are inside it."""
    item = root.value[index]
    begin, end = item.start_mark.index, _end(item)
    start = text.rfind("\n", 0, begin) + 1
    if text[start:begin].strip() == "-":
        return text[start : _line_end(text, end)].rstrip() + "\n"
    # Everything is on one line, so only take what is of this item.
    return f"- {text[begin:end]}\n"


def key_text(node_id: str) -> str:
    """Return a node id as YAML, in quotes if YAML would read it as a number or so."""
    return node_id if yaml_util.parse_yaml(node_id) == node_id else f'"{node_id}"'


def is_elsewhere(node: yaml.Node) -> bool:
    """Return if a part of this value comes from another file.

    Such as `!secret` or `!include`. Writing the value here would lose that.
    """
    if node.tag.startswith("!"):
        return True
    if not isinstance(node, yaml.CollectionNode):
        return False
    return any(
        is_elsewhere(part)
        for item in node.value
        for part in (item if isinstance(item, tuple) else (item,))
    )


def column_of(mapping: yaml.Node) -> int:
    """Return how far the keys of a mapping are indented."""
    return int(mapping.value[0][0].start_mark.column)


def _end(node: yaml.Node) -> int:
    """Return where a value ends, without the comments and empty lines after it."""
    if isinstance(node, yaml.CollectionNode) and not node.flow_style:
        last = node.value[-1]
        return _end(last[1] if isinstance(last, tuple) else last)
    return int(node.end_mark.index)


def mapping_edits(
    text: str,
    mapping: yaml.Node,
    changes: dict[str, str | None],
    before: str | None = None,
) -> list[Edit]:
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

    def piece(pair: _Pair) -> Edit:
        key, value = pair
        start, end = key.start_mark.index, _end(value)
        if new := changes.get(key.value):
            return start, end, f"{key.value}:{new}"
        return start, end, text[start:end]

    if mapping.flow_style:
        # Written on one line, as `{a: 1, b: 2}`. The commas change too, so write
        # everything between the braces again.
        inside = ", ".join([*(piece(pair)[2] for pair in kept), *added])
        return [(pairs[0][0].start_mark.index, _end(pairs[-1][1]), inside)]

    if not kept:
        # No key stays, such as when an action becomes a delay. Put the new keys in the
        # place of all old ones.
        start, end = pairs[0][0].start_mark.index, _end(pairs[-1][1])
        rest = "\n" if text[end - 1] == "\n" else ""
        return [(start, end, f"\n{' ' * column_of(mapping)}".join(added) + rest)]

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
        indent = " " * column_of(mapping)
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
