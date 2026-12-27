"""Read and write flows.yaml. All of it runs in the executor."""

from collections.abc import Mapping
from pathlib import Path
from typing import Any

from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import yaml as yaml_util
from homeassistant.util.file import write_utf8_file_atomic

from .const import FLOWS_FILE
from .errors import FlowConfigError, FlowEditError
from .secret_guard import refuse_secrets


def load_flows_file(config_dir: str) -> list[Any]:
    """Read flows.yaml."""
    path = Path(config_dir) / FLOWS_FILE
    # Normal for somebody who has no flows yet.
    if not path.exists():
        return []
    try:
        data = yaml_util.load_yaml(path, yaml_util.Secrets(Path(config_dir)))
    except (HomeAssistantError, OSError) as err:
        raise FlowConfigError("file_unreadable", file=FLOWS_FILE, error=err) from err
    if not data:
        return []
    if not isinstance(data, list):
        raise FlowConfigError("file_not_a_list", file=FLOWS_FILE)
    return data


def to_yaml(flow: Mapping[str, Any]) -> str:
    """Return a flow as text, as an item of a list."""
    text = yaml_util.dump([flow])
    # Read it back. If something came out different, refuse it, because the flow would
    # do something else.
    if yaml_util.parse_yaml(text) != [flow]:
        raise FlowEditError("not_yaml")
    return text


def append_flow(config_dir: str, flow: Mapping[str, Any]) -> None:
    """Add a flow at the end of flows.yaml.

    What is in there stays exactly as it is, comments included.
    """
    path = Path(config_dir) / FLOWS_FILE
    present = load_flows_file(config_dir)
    if any(isinstance(item, dict) and item.get("id") == flow["id"] for item in present):
        raise FlowEditError("id_taken", flow=flow["id"])

    text = path.read_text(encoding="utf-8") if path.exists() else ""
    if not present:
        # Nothing but perhaps comments, or an empty list.
        text = "".join(
            line for line in text.splitlines(True) if line.lstrip().startswith("#")
        )
    if text and not text.endswith("\n"):
        text += "\n"
    text += to_yaml(flow)
    write_flows(config_dir, text, [*present, flow])


def write_flows(config_dir: str, text: str, wanted: list[Any]) -> None:
    """Write flows.yaml, but only if it then holds exactly what is wanted."""
    path = Path(config_dir) / FLOWS_FILE
    # First write it to another file and read that, to see if it is right. In the same
    # folder, because flows.yaml can include other files from there.
    draft = path.with_name(f"{FLOWS_FILE}.new")
    try:
        write_utf8_file_atomic(str(draft), text)
        result = yaml_util.load_yaml(draft, yaml_util.Secrets(Path(config_dir)))
    except HomeAssistantError:
        result = None
    finally:
        draft.unlink(missing_ok=True)
    # After removing the last flow only comments are left. YAML reads that as None, not
    # as an empty list.
    if (result or []) != wanted:
        raise FlowEditError("file_too_special", file=FLOWS_FILE)
    before = path.read_text(encoding="utf-8") if path.exists() else ""
    refuse_secrets(config_dir, before, text)
    # Atomic, so a crash can never leave half a file.
    write_utf8_file_atomic(str(path), text)
