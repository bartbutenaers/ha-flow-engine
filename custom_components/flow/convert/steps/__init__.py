"""The keywords that need more than copying. A new one is a file, and a line below.

A step with another keyword is copied as it is, so a step that is new in Home Assistant
works without a change here.
"""

from __future__ import annotations

from .base import StepConverter, block
from .choose import convert_choose
from .conversation_response import convert_conversation_response
from .if_ import convert_if
from .other import convert_other
from .parallel import convert_parallel
from .repeat import convert_repeat
from .sequence import convert_sequence
from .stop import convert_stop

__all__ = ["STEPS", "convert_other"]

STEPS: dict[str, StepConverter] = {
    "sequence": block("sequence", convert_sequence),
    "if": block("if", convert_if),
    "choose": block("choose", convert_choose),
    "parallel": block("parallel", convert_parallel),
    "repeat": block("repeat", convert_repeat),
    "set_conversation_response": convert_conversation_response,
    "stop": convert_stop,
}
