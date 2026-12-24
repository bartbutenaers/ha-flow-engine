"""Run the tests: python tests/run.py [pytest options].

Home Assistant 2026.12 must be imported before the plugins of pytest.
"""

import sys

import homeassistant  # noqa: F401
import homeassistant.components.logger as ha_logger
import pytest

# The newest test tools are made for 2026.10 and expect this private name.
if not hasattr(ha_logger, "_clear_logger_overwrites"):
    from homeassistant.components.logger.helpers import _clear_logger_overwrites

    ha_logger._clear_logger_overwrites = _clear_logger_overwrites

if __name__ == "__main__":
    sys.exit(pytest.main(["-p", "no:sugar", *sys.argv[1:]]))
