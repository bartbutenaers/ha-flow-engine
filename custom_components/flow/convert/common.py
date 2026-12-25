"""Small things that all parts of the converter need."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.exceptions import HomeAssistantError


class ConvertError(HomeAssistantError):
    """This automation has something that a flow cannot do."""


def as_list(value: Any) -> list[Any]:
    """Return a list, whatever was written."""
    if value is None:
        return []
    return value if isinstance(value, list) else [value]


def renamed(config: Mapping[str, Any], old: str, new: str) -> dict[str, Any]:
    """Return the settings with the present name of a key."""
    return {(new if key == old else key): value for key, value in config.items()}


def check_enabled(step: Mapping[str, Any]) -> None:
    """Refuse a template that decides if a step is enabled."""
    if not isinstance(step.get("enabled", True), bool):
        raise ConvertError("A template for 'enabled'")


def name_of(kind: str, config: Mapping[str, Any]) -> str:
    """Return a name for a node: what it does, and with what."""
    target = config.get("target")
    entity = config.get("entity_id") or (
        target.get("entity_id") if isinstance(target, Mapping) else None
    )
    if isinstance(entity, list) and len(entity) == 1:
        entity = entity[0]
    if isinstance(entity, str) and entity.count(".") == 1 and "{" not in entity:
        return f"{kind.split('.')[-1]}_{entity.split('.')[1]}"
    return kind
