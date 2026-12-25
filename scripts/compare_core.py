"""Run the script tests of Home Assistant on our engine.

Gets the tests of the installed version from GitHub, and runs them with a stand-in for
the Script class that converts the steps to a flow. Every test gets a process of its
own, because one that hangs would hold up the others.

    scripts/compare_core [part of a test name]
"""

from concurrent.futures import ThreadPoolExecutor
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent.parent
KNOWN = ROOT / "scripts" / "compare_core.txt"
PLUGIN = ROOT / "scripts" / "compare_core_plugin.py"
SOURCE = "https://github.com/home-assistant/core"
TIMEOUT = 20


def fetch(folder: Path) -> Path:
    """Get the tests of the version that is installed."""
    from homeassistant.const import __version__

    def git(*args: str) -> None:
        subprocess.run(["git", "-c", "advice.detachedHead=false", *args], check=True)

    core = folder / "core"
    options = ["--depth", "1", "--filter=blob:none", "--sparse", "--quiet"]
    git("clone", *options, "--branch", __version__, SOURCE, str(core))
    wanted = "/tests/helpers/test_script.py"
    git("-C", str(core), "sparse-checkout", "set", "--no-cone", wanted)
    target = folder / "test_ha_script.py"
    shutil.copy(core / "tests" / "helpers" / "test_script.py", target)
    shutil.copy(PLUGIN, folder / "conftest.py")
    return target


def passes(folder: Path, name: str) -> bool:
    """Run one test."""
    command = [sys.executable, str(ROOT / "tests" / "run.py"), "-q"]
    command += ["-p", "no:cacheprovider", "-o", "asyncio_mode=auto"]
    command += [f"--rootdir={folder}", f"{folder}/test_ha_script.py::{name}"]
    try:
        result = subprocess.run(
            command,
            cwd=folder,
            env={**os.environ, "PYTHONPATH": str(ROOT)},
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=TIMEOUT,
            check=False,
        )
    except subprocess.TimeoutExpired:
        return False
    return result.returncode == 0


def main() -> int:
    """Compare what passes with what is known."""
    lines = KNOWN.read_text().splitlines()
    known = {line for line in lines if line and not line.startswith("#")}
    with tempfile.TemporaryDirectory() as temporary:
        folder = Path(temporary)
        text = fetch(folder).read_text()
        names = sorted(
            set(re.findall(r"^(?:async )?def (test_\w+)", text, re.MULTILINE))
        )
        if len(sys.argv) > 1:
            names = [name for name in names if sys.argv[1] in name]
        with ThreadPoolExecutor(os.cpu_count() or 2) as pool:
            results = dict(
                zip(names, pool.map(lambda n: passes(folder, n), names), strict=True)
            )
    failed = {name for name, passed in results.items() if not passed}
    print(f"{len(names) - len(failed)} of {len(names)} tests pass,")
    print(f"{len(failed & known)} fail for a known reason, see {KNOWN.name}")
    for name in sorted(failed - known):
        print("FAIL", name)
    for name in sorted((known & set(names)) - failed):
        print("Passes now, take it out of the list:", name)
    return 1 if failed - known else 0


if __name__ == "__main__":
    sys.exit(main())
