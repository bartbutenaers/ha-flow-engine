"""The types of nodes, with the examples that the panel is tested with too."""

import json
from pathlib import Path
from typing import Any

import pytest

from custom_components.flow.const import CONF_ELSE
from custom_components.flow.nodes import KINDS, kind_of

EXAMPLES = json.loads((Path(__file__).parent / "node_types.json").read_text())


@pytest.mark.parametrize("example", EXAMPLES, ids=lambda item: str(item["config"]))
def test_type_and_links(example: dict[str, Any]):
    """The panel has its own list of types, that has to say the same."""
    config = example["config"]
    kind = kind_of(config)
    links = list(kind.links_of(config))
    # Refused with a message of its own, so it is in the list here.
    if kind.name == "wait" and "timeout" not in config and CONF_ELSE in links:
        links.remove(CONF_ELSE)
    assert (kind.name, links) == (example["type"], example["links"])


def test_every_type_has_an_example():
    """A new type also needs a line for the panel."""
    assert {item["type"] for item in EXAMPLES} == {kind.name for kind in KINDS}
