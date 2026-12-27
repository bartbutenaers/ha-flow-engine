"""Makes sure that no secret ends up readable in flows.yaml.

A person writes `!secret name`, but the panel gets the real value, because it shows the
real settings. So a copy of a node in the panel would write that value in the file.
"""

from collections import Counter
from pathlib import Path

from homeassistant.util import yaml as yaml_util
import yaml

from .const import CONF_LAYOUT, FLOWS_FILE
from .errors import FlowEditError
from .yaml_text import parse

# Do not look for shorter values. A secret such as `on` would be found in every flow.
_SHORTEST = 4


def refuse_secrets(config_dir: str, before: str, after: str) -> None:
    """Raise an error if the new text shows a secret that the old text did not show."""
    path = Path(config_dir) / "secrets.yaml"
    if not path.exists():
        return
    names = {
        str(value): name
        for name, value in yaml_util.load_yaml_dict(path).items()
        if len(str(value)) >= _SHORTEST
    }
    # Only look at what is new. Somebody can have written such a value on purpose.
    more = _values(after) - _values(before)
    for value in more:
        if value in names:
            raise FlowEditError("secret_readable", secret=names[value], file=FLOWS_FILE)


def _values(text: str) -> Counter[str]:
    """Return every value in the text, and how often it is there."""
    found: Counter[str] = Counter()

    def look(node: yaml.Node) -> None:
        if isinstance(node, yaml.MappingNode):
            for key, value in node.value:
                # The layout only has numbers, and one of those can happen to be a PIN
                # code.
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
