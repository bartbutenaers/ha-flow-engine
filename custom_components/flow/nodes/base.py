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
    """One node of a flow, after it was checked."""

    id: str
    # As written in flows.yaml, where `1:` is a number.
    key: Any
    kind: type[NodeKind]
    config: Any
    # For every connection, such as `next`, the ids of the nodes that it leads to.
    links: dict[str, list[str]] = field(default_factory=dict)
    enabled: bool = True

    @property
    def targets(self) -> set[str]:
        """Return the ids of all nodes that can come right after this one."""
        return {target for targets in self.links.values() for target in targets}


class NodeKind:
    """A type of node, with what is the same for most types.

    Every type inherits this, and only changes what is different.
    """

    name: ClassVar[str]
    # A node is of this type when it has one of these settings, such as `delay`.
    keys: ClassVar[tuple[str, ...]] = ()
    # Other settings that it may have. Only for types that Home Assistant does not know,
    # because it checks its own.
    settings: ClassVar[tuple[str, ...]] = ()
    links: ClassVar[tuple[str, ...]] = (CONF_NEXT,)
    # The connection to follow when the node is disabled, as if it had gone well.
    skip: ClassVar[str] = CONF_NEXT
    # A flow starts at this node, so no connection may lead to it.
    starts: ClassVar[bool] = False
    # Paths join in this node. The waiting for each other is done in run.py.
    merges: ClassVar[bool] = False
    # It changes nothing in the house and does not wait. So when it is right behind a
    # trigger, the engine can do it before there is a run, see engine.py.
    lead_in: ClassVar[bool] = False

    def __init__(self, node: Node, flow: FlowConfig) -> None:
        """Initialize the node. Made once when the flow is loaded, not for every run."""
        self.node = node
        self.flow = flow

    @classmethod
    def matches(cls, config: Mapping[str, Any]) -> bool:
        """Return if these settings are for this type."""
        return any(key in config for key in cls.keys)

    @classmethod
    def check(cls, node_id: str, config: Mapping[str, Any]) -> None:
        """Raise an error for a setting that a flow does with connections instead."""

    @classmethod
    def links_of(cls, config: Mapping[str, Any]) -> tuple[str, ...]:
        """Return which connections this node can have.

        Can depend on the settings: only a wait with a timeout has an `else`.
        """
        return cls.links

    @classmethod
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Check the settings, and return them in the form that the node uses.

        Most types let Home Assistant do that. This is for the ones it does not know.
        """
        known = {CONF_ALIAS, CONF_ENABLED, CONF_NOTE, *cls.keys, *cls.settings}
        if unknown := set(config) - known:
            names = ", ".join(sorted(map(str, unknown)))
            raise FlowConfigError("unknown_settings", node=node_id, names=names)
        return config

    async def async_setup(self, hass: HomeAssistant) -> None:
        """Prepare what the node needs to run. Called once, when the flow is loaded."""

    async def async_unload(self) -> None:
        """Clean up what async_setup prepared. Called when the flow is removed."""

    def run(self, path: Path, step: Step) -> str:
        """Run a node that is done at once. Returns the connection to follow.

        A type has its own version of this one, or of async_run.
        """
        step.finish(Outcome.DONE)
        return CONF_NEXT

    async def async_run(self, path: Path, context: Context, step: Step) -> str:
        """Run a node that can take a while. Returns the connection to follow."""
        return self.run(path, step)

    def failed(self, step: Step, err: Exception) -> str:
        """Handle an error in this node.

        Returns `on_error` when that is connected. Otherwise the error stops the whole
        run.
        """
        step.add_trace()
        reason = str(err) or type(err).__name__
        step.finish(Outcome.ERROR, err)
        if self.node.links.get(CONF_ON_ERROR):
            LOGGER.warning(
                "Flow '%s': node '%s' failed: %s", self.flow.alias, self.node.id, reason
            )
            return CONF_ON_ERROR
        raise FlowError("node_failed", node=self.node.id, error=reason) from err
