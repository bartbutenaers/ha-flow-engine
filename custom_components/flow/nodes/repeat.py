"""A counter for a loop. The loop itself is a connection back to this node."""

from collections.abc import Mapping
from dataclasses import replace
from typing import Any, override

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import TemplateError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.template import Template, render_complex
import probatio

from custom_components.flow.const import CONF_ELSE, CONF_REPEAT, CONF_THEN
from custom_components.flow.errors import FlowError
from custom_components.flow.path import Loop, Path
from custom_components.flow.run_log import Outcome, Step, plain

from .base import NodeKind

# Not None, because a variable can be None.
_MISSING = object()

_SCHEMA = probatio.Any(
    None,
    probatio.Schema(
        {
            probatio.Exclusive("count", "repeat"): probatio.Any(
                probatio.All(probatio.Coerce(int), probatio.Range(min=0)), cv.template
            ),
            probatio.Exclusive("for_each", "repeat"): probatio.Any(
                cv.dynamic_template, probatio.All(list, cv.template_complex)
            ),
        }
    ),
)


class RepeatNode(NodeKind):
    """The settings of `repeat` in Home Assistant, without the steps inside."""

    name = "repeat"
    keys = (CONF_REPEAT,)
    links = (CONF_THEN, CONF_ELSE)
    skip = CONF_ELSE

    @classmethod
    @override
    async def async_validate(
        cls,
        hass: HomeAssistant,
        node_id: str,
        config: dict[str, Any],
        links: Mapping[str, list[str]],
    ) -> Any:
        """Validate how often to repeat."""
        config = await super().async_validate(hass, node_id, config, links)
        config[CONF_REPEAT] = _SCHEMA(config[CONF_REPEAT]) or {}
        return config

    @override
    def run(self, path: Path, step: Step) -> str:
        """Count, and pick the side for another time or for being done."""
        node_id = self.node.id
        if (loop := path.loops.get(node_id)) is None:
            total, items = self._times(path.variables)
            outer = path.variables.get(CONF_REPEAT, _MISSING)
            loop = Loop(0, total, items, outer)
        else:
            # Loops inside this one that were left halfway are over now.
            for inner in list(path.loops)[list(path.loops).index(node_id) + 1 :]:
                del path.loops[inner]

        index = loop.index + 1
        if loop.count is not None and index > loop.count:
            return self._done(path, step, loop)

        path.loops[node_id] = replace(loop, index=index)
        state = {"first": index == 1, "index": index}
        if loop.count:
            state["last"] = index == loop.count
        if loop.items is not None and loop.items[index - 1] is not None:
            state["item"] = loop.items[index - 1]
        path.write({CONF_REPEAT: state})
        step.details[CONF_REPEAT] = {"result": plain({**state, "count": loop.count})}
        step.finish(Outcome.YES)
        return CONF_THEN

    def _done(self, path: Path, step: Step, loop: Loop) -> str:
        """Leave the loop."""
        path.loops.pop(self.node.id, None)
        # The loop around this one needs its own count back.
        if loop.outer is _MISSING:
            path.variables.pop(CONF_REPEAT, None)
        else:
            path.write({CONF_REPEAT: loop.outer})
        step.details[CONF_REPEAT] = {"result": {"count": loop.count, "finished": True}}
        step.finish(Outcome.DONE)
        return CONF_ELSE

    def _times(
        self, variables: Mapping[str, Any]
    ) -> tuple[int | None, list[Any] | None]:
        """Return how often to repeat, and with what."""
        config = self.node.config[CONF_REPEAT]
        try:
            if "for_each" in config:
                items = render_complex(config["for_each"], variables)
                if not isinstance(items, list):
                    raise FlowError("for_each_not_a_list", node=self.node.id)
                return len(items), items
            times = config.get("count")
            if isinstance(times, Template):
                times = int(times.async_render(variables))
        except (TemplateError, ValueError) as err:
            raise FlowError("node_failed", node=self.node.id, error=err) from err
        return times, None
