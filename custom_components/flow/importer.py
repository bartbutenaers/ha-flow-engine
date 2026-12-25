"""Add classic automations to flows.yaml as flows.

The automation itself is never touched. Because both would do the same thing twice, a
flow that is added here starts switched off.
"""

from __future__ import annotations

from collections.abc import Mapping
from pathlib import Path
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import yaml as yaml_util
from homeassistant.util.file import write_utf8_file_atomic

from .config import FlowConfig, async_parse_flow, load_flows_file
from .const import CONF_INITIAL_STATE, FLOWS_FILE, LOGGER
from .convert import ConvertError, convert_automation

if TYPE_CHECKING:
    from homeassistant.components.automation.entity import BaseAutomationEntity

# A shorter one, such as `on`, would be found everywhere by accident.
_SHORTEST_SECRET = 4


@callback
def _automations(hass: HomeAssistant) -> list[BaseAutomationEntity]:
    """Return the automations that Home Assistant has loaded."""
    if "automation" not in hass.config.components:
        return []
    # Not everybody uses automations, so do not load them for nothing.
    from homeassistant.components.automation.const import DATA_COMPONENT

    return list(hass.data[DATA_COMPONENT].entities)


@callback
def async_list_automations(hass: HomeAssistant) -> list[dict[str, Any]]:
    """Return all automations, with the reason if one cannot be converted."""
    result = []
    for entity in _automations(hass):
        reason = None
        try:
            _convert(entity)
        except ConvertError as err:
            reason = str(err)
        except Exception as err:
            LOGGER.exception("Unexpected error while converting %s", entity.entity_id)
            reason = str(err) or type(err).__name__
        name = entity.name if isinstance(entity.name, str) else entity.entity_id
        result.append({"entity_id": entity.entity_id, "name": name, "problem": reason})
    return sorted(result, key=lambda item: item["name"].casefold())


def _convert(entity: BaseAutomationEntity) -> dict[str, Any]:
    """Return an automation as a flow."""
    raw = getattr(entity, "raw_config", None)
    if not entity.available or not raw:
        raise ConvertError("Home Assistant could not load this automation")
    flow = convert_automation(raw)
    if flow.get(CONF_INITIAL_STATE):
        # It would be switched on by itself after a restart, next to the original.
        del flow[CONF_INITIAL_STATE]
    return flow


async def async_convert(
    hass: HomeAssistant, entity_id: str
) -> tuple[dict[str, Any], FlowConfig]:
    """Return an automation as a flow, as written and validated."""
    for entity in _automations(hass):
        if entity.entity_id == entity_id:
            raw = _convert(entity)
            return raw, await async_parse_flow(hass, raw)
    raise ConvertError(f"There is no automation {entity_id}")


def to_yaml(flow: Mapping[str, Any]) -> str:
    """Return a flow as text, as an item of a list."""
    text = yaml_util.dump([flow])
    # Better refuse than add a flow that does something else.
    if yaml_util.parse_yaml(text) != [flow]:
        raise ConvertError("This cannot be written as YAML")
    return text


def import_flow(config_dir: str, flow: Mapping[str, Any]) -> None:
    """Add a converted automation to flows.yaml. Runs in the executor."""
    _refuse_secrets(config_dir, flow)
    append_flow(config_dir, flow)


def append_flow(config_dir: str, flow: Mapping[str, Any]) -> None:
    """Add a flow at the end of flows.yaml. Runs in the executor.

    What is in there stays exactly as it is, comments included.
    """
    path = Path(config_dir) / FLOWS_FILE
    present = load_flows_file(config_dir)
    if any(isinstance(item, dict) and item.get("id") == flow["id"] for item in present):
        raise HomeAssistantError(f"There is already a flow with id {flow['id']}")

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
    # Read it back from a file next to it, because it can refer to other files.
    draft = path.with_name(f"{FLOWS_FILE}.new")
    try:
        write_utf8_file_atomic(str(draft), text)
        result = yaml_util.load_yaml(draft, yaml_util.Secrets(Path(config_dir)))
    except HomeAssistantError:
        result = None
    finally:
        draft.unlink(missing_ok=True)
    # Without flows only comments are left, which is nothing at all.
    if (result or []) != wanted:
        raise HomeAssistantError(
            f"{FLOWS_FILE} is written in a way that the panel cannot change"
        )
    # Atomic, so a crash can never leave half a file.
    write_utf8_file_atomic(str(path), text)


def _refuse_secrets(config_dir: str, flow: Mapping[str, Any]) -> None:
    """Do not copy what somebody keeps in secrets.yaml to another file."""
    path = Path(config_dir) / "secrets.yaml"
    if not path.exists():
        return
    values = {str(value): key for key, value in yaml_util.load_yaml_dict(path).items()}

    def look(value: Any) -> None:
        if isinstance(value, Mapping):
            for item in value.values():
                look(item)
        elif isinstance(value, list):
            for item in value:
                look(item)
        elif len(str(value)) >= _SHORTEST_SECRET and str(value) in values:
            raise ConvertError(
                f"This automation uses the secret '{values[str(value)]}', which would"
                f" become readable in {FLOWS_FILE}"
            )

    look(flow)
