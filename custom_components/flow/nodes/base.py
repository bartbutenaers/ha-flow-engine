"""What every type of node has.

A type is one class in a file of its own. The class itself tells how to recognize and
validate a node. An instance is one node of a flow that is ready to run.
"""

from collections.abc import Mapping
from dataclasses import dataclass, field
from typing import TYPE_CHECKING, Any, ClassVar

from homeassistant.const import CONF_ALIAS, CONF_ENABLED, CONF_NOTE
from homeassistant.core import Context, HomeAssistant

from custom_components.flow.const import CONF_NEXT, CONF_ON_ERROR, LOGGER
from custom_components.flow.errors import FlowConfigError, FlowError
from custom_components.flow.path import Path
from custom_components.flow.run_log import Outcome, Step

if TYPE_CHECKING:
    from custom_components.flow.config import FlowConfig


@dataclass(slots=True)
class Node:
    """One node as it is in a flow."""

    id: str
    # As written in flows.yaml, where `1:` is a number.
    key: Any
    kind: type[NodeKind]
    config: Any
    # Per connection key, such as `next`, the nodes it leads to.
    links: dict[str, list[str]] = field(default_factory=dict)
    enabled: bool = True

    @property
    def targets(self) -> set[str]:
        """Return every node this node can lead to."""
        return {target for targets in self.links.values() for target in targets}


class NodeKind:
    """A type of node. What is here is what most of them do."""

    name: ClassVar[str]
    # The settings by which it is recognized.
    keys: ClassVar[tuple[str, ...]] = ()
    # Its other settings, when Home Assistant does not validate them.
    settings: ClassVar[tuple[str, ...]] = ()
    links: ClassVar[tuple[str, ...]] = (CONF_NEXT,)
    # Where a node that is disabled goes: as if there is nothing wrong.
    skip: ClassVar[str] = CONF_NEXT
    # A flow starts here, so nothing can lead to it.
    starts: ClassVar[bool] = False
    # Holds paths until the others are in.
    merges: ClassVar[bool] = False
    # Only looks or remembers, so it can run before there is a run.
    lead_in: ClassVar[bool] = False

    def __init__(self, node: Node, flow: FlowConfig) -> None:
        """Initialize a node that is going to run."""
        self.node = node
        self.flow = flow

    @classmethod
    def matches(cls, config: Mapping[str, Any]) -> bool:
        """Return if these settings are for this type."""
        return any(key in config for key in cls.keys)

    @classmethod
    def check(cls, node_id: str, config: Mapping[str, Any]) -> None:
        """Refuse what a flow does in another way."""

    @classmethod
    def links_of(cls, config: Mapping[str, Any]) -> tuple[str, ...]:
        """Return the connections that are possible with these settings."""
        return cls.links

    @classmethod
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Validate the settings. Here for types that Home Assistant does not know."""
        known = {CONF_ALIAS, CONF_ENABLED, CONF_NOTE, *cls.keys, *cls.settings}
        if unknown := set(config) - known:
            names = ", ".join(sorted(map(str, unknown)))
            raise FlowConfigError("unknown_settings", node=node_id, names=names)
        return config

    async def async_setup(self, hass: HomeAssistant) -> None:
        """Prepare the node."""

    async def async_unload(self) -> None:
        """Release what was prepared."""

    def run(self, path: Path, step: Step) -> str:
        """Run without waiting for anything. Returns the connection to follow."""
        step.finish(Outcome.DONE)
        return CONF_NEXT

    async def async_run(self, path: Path, context: Context, step: Step) -> str:
        """Run the node. Returns the connection to follow."""
        return self.run(path, step)

    def failed(self, step: Step, err: Exception) -> str:
        """Take the connection for errors, or stop the run if there is none."""
        step.add_trace()
        reason = str(err) or type(err).__name__
        step.finish(Outcome.ERROR, err)
        if self.node.links.get(CONF_ON_ERROR):
            LOGGER.warning(
                "Flow '%s': node '%s' failed: %s", self.flow.alias, self.node.id, reason
            )
            return CONF_ON_ERROR
        raise FlowError("node_failed", node=self.node.id, error=reason) from err
