"""Small things that all parts of the converter need."""

from collections.abc import Mapping
from typing import Any

from custom_components.flow.errors import FlowEngineError


class ConvertError(FlowEngineError):
    """This automation has something that a flow cannot do."""


def as_list(value: Any) -> list[Any]:
    """Return a list. In YAML, people may write a single item without a list around it."""
    if value is None:
        return []
    return value if isinstance(value, list) else [value]


def renamed(config: Mapping[str, Any], old: str, new: str) -> dict[str, Any]:
    """Return the settings with the new name of a key. `service` is now `action`."""
    return {(new if key == old else key): value for key, value in config.items()}


def check_enabled(step: Mapping[str, Any]) -> None:
    """Refuse a step that uses a template to say if it is enabled. A flow cannot."""
    if not isinstance(step.get("enabled", True), bool):
        raise ConvertError("convert_enabled")


def name_of(kind: str, config: Mapping[str, Any]) -> str:
    """Return a name for a node, such as `turn_on_lamp`."""
    target = config.get("target")
    entity = config.get("entity_id") or (
        target.get("entity_id") if isinstance(target, Mapping) else None
    )
    if isinstance(entity, list) and len(entity) == 1:
        entity = entity[0]
    if isinstance(entity, str) and entity.count(".") == 1 and "{" not in entity:
        return f"{kind.rsplit('.', maxsplit=1)[-1]}_{entity.split('.')[1]}"
    return kind
