"""Remember what happened in the last runs of a flow.

Made for people: per node one step with its result. The details come from the trace
helpers of Home Assistant, so they are the same as in the trace of an automation.
Nothing in here may ever make a run fail.
"""

from collections import deque
from collections.abc import Iterator, Mapping
from contextlib import contextmanager
from dataclasses import dataclass, field
from datetime import datetime
from enum import StrEnum
from typing import Any

from homeassistant.helpers.trace import trace_get
from homeassistant.util import dt as dt_util
from homeassistant.util.ulid import ulid_now

from .const import LOGGER, STORED_STEPS
from .errors import describe

# Everything is kept in memory and sent to the browser, so keep it small.
_MAX_TEXT = 500
_MAX_ITEMS = 50
_MAX_DEPTH = 6


class Outcome(StrEnum):
    """How a run or a step is going, or ended."""

    NOT_STARTED = "not_started"
    QUEUED = "queued"
    RUNNING = "running"
    DONE = "done"
    YES = "yes"
    NO = "no"
    SKIPPED = "skipped"
    STOPPED = "stopped"
    CANCELLED = "cancelled"
    ERROR = "error"


def plain(value: Any, depth: int = 0) -> Any:
    """Return a short copy that can always be sent as JSON."""
    if value is None or isinstance(value, bool | int | float):
        return value
    if isinstance(value, str):
        return value[:_MAX_TEXT]
    if depth < _MAX_DEPTH:
        if isinstance(value, Mapping):
            items = list(value.items())[:_MAX_ITEMS]
            return {str(key): plain(item, depth + 1) for key, item in items}
        if isinstance(value, list | tuple | set | frozenset):
            return [plain(item, depth + 1) for item in list(value)[:_MAX_ITEMS]]
    if isinstance(value, datetime):
        return value.isoformat()
    return str(value)[:_MAX_TEXT]


@dataclass(slots=True)
class Step:
    """One visit to a node."""

    node: str
    started: datetime
    finished: datetime | None = None
    outcome: Outcome = Outcome.RUNNING
    # For the panel, see `describe`.
    error: dict[str, Any] | None = None
    details: dict[str, Any] = field(default_factory=dict)

    def finish(self, outcome: Outcome, error: Exception | None = None) -> None:
        """Close the step."""
        self.finished = dt_util.utcnow()
        self.outcome = outcome
        self.error = plain(describe(error)) if error else None

    def add_trace(self) -> None:
        """Keep what the trace helpers of Home Assistant noted for this node."""
        try:
            for path, elements in (trace_get(clear=False) or {}).items():
                data = elements[-1].as_dict()
                found = {key: data[key] for key in ("result", "error") if key in data}
                if found:
                    self.details[path] = plain(found)
        except Exception:  # noqa: BLE001
            LOGGER.debug("No details for node '%s'", self.node, exc_info=True)

    def as_dict(self) -> dict[str, Any]:
        """Return the step for the frontend."""
        return {
            "node": self.node,
            "started": self.started.isoformat(),
            "finished": self.finished.isoformat() if self.finished else None,
            "outcome": self.outcome,
            "error": self.error,
            "details": self.details,
        }


class RunLog:
    """What happened in one run."""

    def __init__(self, start: str, trigger: Mapping[str, Any]) -> None:
        """Initialize the log."""
        self.run_id = ulid_now()
        self.start = start
        self.started = dt_util.utcnow()
        self.finished: datetime | None = None
        self.outcome = Outcome.QUEUED
        self.error: dict[str, Any] | None = None
        self._trigger = _describe_trigger(trigger)
        # A loop can take many steps, only the last ones are kept in full. The
        # counts and connections are for the whole run.
        self._steps: deque[Step] = deque(maxlen=STORED_STEPS)
        self._visits: dict[str, int] = {}
        self._links: set[tuple[str, str, str]] = set()

    @property
    def short_id(self) -> str:
        """Return enough of the id to tell runs apart in the log."""
        return self.run_id[-5:]

    def step(self, node: str) -> Step:
        """Note that a node starts."""
        step = Step(node, dt_util.utcnow())
        if node == self.start:
            step.details["trigger"] = self._trigger
        self._steps.append(step)
        self._visits[node] = self._visits.get(node, 0) + 1
        return step

    @contextmanager
    def step_for(self, node: str) -> Iterator[Step]:
        """Note a node, and how it ends when it does not finish by itself."""
        step = self.step(node)
        try:
            yield step
        except BaseException as err:
            if step.finished is None:
                step.add_trace()
                if isinstance(err, Exception):
                    step.finish(Outcome.ERROR, err)
                else:
                    step.finish(Outcome.CANCELLED)
            raise

    def link(self, source: str, port: str, target: str) -> None:
        """Note that a connection was followed."""
        self._links.add((source, port, target))

    def finish(self, outcome: Outcome, error: Exception | None = None) -> None:
        """Close the run. The first reason counts."""
        if self.finished is None:
            self.finished = dt_util.utcnow()
            self.outcome = outcome
            self.error = plain(describe(error)) if error else None

    def summary(self) -> dict[str, Any]:
        """Return the run without its steps."""
        return {
            "run_id": self.run_id,
            "start": self.start,
            "started": self.started.isoformat(),
            "finished": self.finished.isoformat() if self.finished else None,
            "outcome": self.outcome,
            "error": self.error,
        }

    def as_dict(self) -> dict[str, Any]:
        """Return the run for the frontend."""
        return {
            **self.summary(),
            "steps": [step.as_dict() for step in self._steps],
            "visits": self._visits,
            "links": sorted(self._links),
        }


def _describe_trigger(trigger: Mapping[str, Any]) -> dict[str, Any]:
    """Keep the few things about a trigger that a person wants to know."""
    result = {
        "platform": trigger.get("platform"),
        "entity_id": trigger.get("entity_id"),
        "description": trigger.get("description"),
    }
    for key in ("from_state", "to_state"):
        if state := trigger.get(key):
            result[key] = getattr(state, "state", None)
    return {key: plain(value) for key, value in result.items()}
