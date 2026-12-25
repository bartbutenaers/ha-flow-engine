"""Keep what is in secrets.yaml out of flows.yaml.

The panel gets the values of secrets, because it shows the real settings. So a node that
somebody copies would write them out.
"""

from __future__ import annotations

from collections import Counter
from pathlib import Path

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import yaml as yaml_util
import yaml

from .const import CONF_LAYOUT, FLOWS_FILE
from .yaml_text import parse

# A shorter one, such as `on`, would be found everywhere by accident.
_SHORTEST = 4


def refuse_secrets(config_dir: str, before: str, after: str) -> None:
    """Refuse a text that has a secret in it which was not readable before."""
    path = Path(config_dir) / "secrets.yaml"
    if not path.exists():
        return
    names = {
        str(value): name
        for name, value in yaml_util.load_yaml_dict(path).items()
        if len(str(value)) >= _SHORTEST
    }
    # Somebody can have written the same value in there on purpose.
    more = _values(after) - _values(before)
    for value in more:
        if value in names:
            raise HomeAssistantError(
                f"This uses the secret '{names[value]}', which would become readable"
                f" in {FLOWS_FILE}"
            )


def _values(text: str) -> Counter[str]:
    """Return every value that can be read in the text."""
    found: Counter[str] = Counter()

    def look(node: yaml.Node) -> None:
        if isinstance(node, yaml.MappingNode):
            for key, value in node.value:
                # A place on the screen can have the same number as a code.
                if key.value != CONF_LAYOUT:
                    look(value)
        elif isinstance(node, yaml.SequenceNode):
            for item in node.value:
                look(item)
        elif not node.tag.startswith("!"):
            found[node.value] += 1

    if (root := parse(text)) is not None:
        look(root)
    return found
