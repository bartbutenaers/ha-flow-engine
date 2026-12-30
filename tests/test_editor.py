"""Tests for changing the connections and places of a flow in flows.yaml."""

from pathlib import Path
from typing import Any
from unittest.mock import patch

from homeassistant.components.websocket_api import ERR_NOT_FOUND
from homeassistant.core import HomeAssistant
from homeassistant.util import yaml as yaml_util
import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_mock_service,
)
from test_flow import START, names, settle
from test_import import command
from test_panel import ask, runs

from custom_components.flow import websocket_api as api
from custom_components.flow.const import DATA_MANAGER, DOMAIN
from custom_components.flow.editor import flow_text, save_flow
from custom_components.flow.errors import FlowEditError
from custom_components.flow.flows_file import load_flows_file

FILE = """# My flows
- id: other
  flow: {start: {trigger: event, event_type: x}}

- id: one   # the first
  alias: One
  flow:
    start:
      trigger: event
      event_type: go
      next: is_on   # look first
    is_on:
      condition: state
      entity_id: light.hall
      state: "on"
      then:
        - a
        - b
      # Nobody home
      else: c
    a: {action: test.mark, data: {name: a}}   # short
    b:
      action: test.mark
      data:
        name: !secret door

    # The last one
    c:
      action: test.mark
      data:
        name: |
          two
          lines
    "1": {wait_for_all: }

# At the end
"""


@pytest.fixture
async def setup(hass: HomeAssistant, tmp_path: Path):
    """Load flows from a real file."""
    hass.config.config_dir = str(tmp_path)
    (tmp_path / "secrets.yaml").write_text("door: very-secret\n")
    path = tmp_path / "flows.yaml"
    path.write_text(FILE)
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return path


def links_of(hass: HomeAssistant):
    """Return the connections of the flow, as the panel has them."""
    flows = ask(hass, api.websocket_list)["flows"]
    nodes = next(flow["nodes"] for flow in flows if flow["flow_id"] == "one")
    return {node_id: dict(node["links"]) for node_id, node in nodes.items()}


def config_of(hass: HomeAssistant):
    """Return the settings, as the panel gets them to edit."""
    return ask(hass, api.websocket_config, flow_id="one")


async def save(hass: HomeAssistant, links: dict[str, Any], **extra: Any):
    """Save as the panel does. Returns what went wrong."""
    nodes = {node_id: {"links": item} for node_id, item in links.items()}
    for node_id, settings in extra.pop("settings", {}).items():
        nodes.setdefault(node_id, {"links": {}})["settings"] = settings
    version = extra.pop("version", None) or config_of(hass)["version"]
    return await command(
        hass, api.websocket_save, flow_id="one", version=version, nodes=nodes, **extra
    )


async def test_only_the_changed_lines_are_written(hass: HomeAssistant, setup: Path):
    calls = async_mock_service(hass, "test", "mark")
    links = links_of(hass)
    links["start"]["next"] = ["is_on", "a"]
    links["is_on"] = {"then": ["c"], "else": []}
    links["a"] = {"next": ["1"]}
    links["b"] = {"next": ["a"], "on_error": ["c", "1"]}
    links["c"] = {"next": ["1"]}
    links["1"] = {"next": ["b"]}
    assert await save(hass, links) is None
    assert setup.read_text() == (
        FILE.replace("next: is_on ", "next: [is_on, a] ")
        .replace("then:\n        - a\n        - b\n", "then: c\n")
        .replace("      else: c\n", "")
        .replace("{name: a}}", '{name: a}, next: "1"}')
        .replace(
            "!secret door\n", '!secret door\n      next: a\n      on_error: [c, "1"]\n'
        )
        .replace("lines\n", 'lines\n      next: "1"\n')
        .replace("{wait_for_all: }", "{wait_for_all:, next: b }")
    )
    assert dict(links_of(hass).items()) == {
        **links,
        "is_on": {"then": ["c"]},
    }

    # And back again, by which every way to remove is used.
    links = {
        **{key: {} for key in links},
        "start": {"next": ["is_on"]},
        "is_on": {"then": ["a", "b"], "else": ["c"]},
    }
    assert await save(hass, links) is None
    assert yaml_util.load_yaml(
        setup, yaml_util.Secrets(setup.parent)
    ) == yaml_util.parse_yaml(FILE.replace("!secret door", "very-secret"))
    assert setup.read_text().count("#") == FILE.count("#")

    hass.states.async_set("light.hall", "off")
    hass.bus.async_fire("go")
    await settle(hass)
    assert names(calls) == ["two\nlines\n"]


async def test_moving_nodes_does_not_disturb_the_flow(hass: HomeAssistant, setup: Path):
    async_mock_service(hass, "test", "mark")
    hass.bus.async_fire("go")
    await settle(hass)
    entity = next(
        item
        for item in hass.data[DATA_MANAGER].component.entities
        if item.flow.id == "one"
    )
    links = links_of(hass)
    layout = {node_id: [index * 10, -5] for index, node_id in enumerate(links)}
    assert await save(hass, links, layout=layout) is None
    text = setup.read_text()
    assert "\n  layout:\n    start: [0, -5]\n" in text
    assert '\n    "1": [50, -5]\n\n# At the end\n' in text
    assert entity.flow.raw["layout"] == layout
    assert len(runs(hass)) == 1

    layout["a"] = [7, 8]
    assert await save(hass, links, layout=layout) is None
    assert setup.read_text() == text.replace("a: [20, -5]", "a: [7, 8]")
    assert entity.hass is hass


@pytest.mark.parametrize("on", [True, False])
@pytest.mark.parametrize("initial", [True, False])
async def test_the_flow_stays_on_or_off(
    hass: HomeAssistant, setup: Path, on: bool, initial: Any
):
    setup.write_text(
        FILE.replace(
            "alias: One", f"alias: One\n  initial_state: {str(initial).lower()}"
        )
    )
    await hass.services.async_call(DOMAIN, "reload", blocking=True)
    action = "turn_on" if on else "turn_off"
    target = {"entity_id": "flow.one"}
    await hass.services.async_call(DOMAIN, action, target, blocking=True)
    links = links_of(hass)
    links["start"] = {}
    assert await save(hass, links) is None
    assert hass.states.get("flow.one").state == ("on" if on else "off")


async def test_what_is_not_right_is_not_saved(hass: HomeAssistant, setup: Path):
    links = links_of(hass)
    wrong = {**links, "a": {"next": ["start"]}}
    assert "only start a flow" in await save(hass, wrong)
    assert 'it can have "next"' in await save(hass, {**links, "start": {"then": ["a"]}})
    assert "in the meantime" in await save(hass, links, version="old")
    written = {"a": {"event": "x", "next": "b"}}
    assert "draw a connection" in await save(hass, links, settings=written)
    assert 'Node "a"' in await save(hass, links, settings={"a": {"delay": "soon"}})
    assert "has no trigger" in await save(hass, {"a": {}})
    gone = await command(hass, api.websocket_save, flow_id="x", version="", nodes={})
    assert 'no flow "x"' in gone
    assert setup.read_text() == FILE

    changed = FILE.replace("event_type: go", "event_type: went")
    setup.write_text(changed)
    assert "reload it first" in await save(hass, {**links, "start": {}})
    assert setup.read_text() == changed


SHORT = "[{id: a, flow: {s: {trigger: event, event_type: x, next: b}, b: {event: y}}}]"
OLD = {
    "id": "a",
    "flow": {
        "s": {"trigger": "event", "event_type": "x", "next": "b"},
        "b": {"event": "y"},
    },
}
NEW = {
    **OLD,
    "flow": {"s": {"trigger": "event", "event_type": "x"}, "b": {"event": "y"}},
    "layout": {"s": [1, 2], "b": [3, 4]},
}


def test_everything_on_one_line(tmp_path: Path):
    path = tmp_path / "flows.yaml"
    path.write_text(SHORT)
    save_flow(str(tmp_path), OLD, NEW)
    assert path.read_text() == (
        "[{id: a, flow: {s: {trigger: event, event_type: x}, b: {event: y}},"
        " layout: {s: [1, 2], b: [3, 4]}}]"
    )


@pytest.mark.parametrize(
    "text",
    [
        "!include_dir_list flows",
        "- !include flows/a.yaml",
        "- id: a\n  flow: !include nodes.yaml",
        # An alias says nothing about where it is used.
        "- id: a\n  flow:\n    s: {trigger: event, event_type: &y y, next: b}\n"
        "    b:\n      event: *y\n",
        "- id: a\n  flow:\n    s: &s\n      trigger: event\n      event_type: x\n"
        "      ? next\n      : b\n    b: {event: y}\n",
    ],
)
def test_a_file_that_cannot_be_changed_stays_as_it_is(tmp_path: Path, text: str):
    path = tmp_path / "flows.yaml"
    path.write_text(text)
    (tmp_path / "flows").mkdir()
    (tmp_path / "flows" / "a.yaml").write_text(SHORT[1:-1])
    (tmp_path / "nodes.yaml").write_text(
        "s: {trigger: event, event_type: x, next: b}\nb: {event: y}"
    )
    (old,) = load_flows_file(str(tmp_path))
    nodes = {**old["flow"], "s": {**old["flow"]["s"]}}
    del nodes["s"]["next"]
    new = {**old, "flow": nodes, "layout": NEW["layout"]}
    with pytest.raises(FlowEditError) as raised:
        save_flow(str(tmp_path), old, new)
    assert raised.value.translation_key == "file_too_special"
    assert path.read_text() == text
    assert not (tmp_path / "flows.yaml.new").exists()


async def test_a_wrong_layout_is_told_at_once(hass: HomeAssistant, setup: Path):
    setup.write_text(FILE.replace("alias: One", "alias: One\n  layout: wide"))
    await hass.services.async_call(DOMAIN, "reload", blocking=True)
    assert (
        "layout"
        in hass.data[DATA_MANAGER].problems["one"][1].translation_placeholders["error"]
    )


async def test_a_check_that_takes_too_long(hass: HomeAssistant, setup: Path):
    with patch(
        "custom_components.flow.manager.async_parse_flow", side_effect=TimeoutError
    ):
        assert await save(hass, links_of(hass)) == "TimeoutError"
    assert setup.read_text() == FILE


async def test_settings_to_edit(hass: HomeAssistant, setup: Path):
    nodes = config_of(hass)["nodes"]
    assert nodes["start"] == {"trigger": "event", "event_type": "go"}
    assert nodes["is_on"]["state"] == "on"
    assert ask(hass, api.websocket_config, flow_id="x") == ERR_NOT_FOUND


async def test_change_settings(hass: HomeAssistant, setup: Path):
    links = links_of(hass)
    settings = {
        "start": {"trigger": "event", "event_type": "went"},
        "a": {"action": "test.mark", "data": {"name": "é: x"}, "enabled": False},
        # Only the name uses a secret, and that does not change.
        "b": {
            "alias": "Two\nlines",
            "action": "test.mark",
            "data": {"name": "very-secret"},
        },
        "c": {"delay": {"seconds": 1}},
    }
    assert await save(hass, links, settings=settings) is None
    text = setup.read_text()
    assert "event_type: went\n      next: is_on   # look first" in text
    assert 'a: {action: test.mark, data: {"name": "é: x"}, "enabled"' not in text
    assert 'data: {"name": "é: x"}, enabled: false}   # short' in text
    assert "name: !secret door\n      alias:" in text
    assert "    c:\n      delay:\n        seconds: 1\n" in text
    assert text.count("#") == FILE.count("#")
    assert config_of(hass)["nodes"]["b"] == settings["b"]


async def test_a_secret_is_never_written_out(hass: HomeAssistant, setup: Path):
    settings = {"b": {"action": "test.mark", "data": {"name": "x"}}}
    assert "!secret" in await save(hass, links_of(hass), settings=settings)
    assert setup.read_text() == FILE


async def test_add_and_remove_nodes(hass: HomeAssistant, setup: Path):
    calls = async_mock_service(hass, "test", "mark")
    links = {
        "start": {"next": ["new"]},
        "c": {},
        "new": {"next": ["2"], "on_error": ["c"]},
        "2": {"next": ["c"]},
    }
    new = {
        "new": {"action": "test.mark", "data": {"name": "new"}, "alias": "on"},
        "2": {"wait_for_all": None},
    }
    layout = {node_id: [0, 0] for node_id in links}
    assert await save(hass, links, settings=new, layout=layout) is None
    text = setup.read_text()
    assert (
        """      next: new   # look first

    # The last one
    c:
      action: test.mark
      data:
        name: |
          two
          lines
    new:
      action: test.mark
      data:
        name: new
      alias: 'on'
      next: '2'
      on_error: c
""".replace("next: '2'", 'next: "2"')
        in text
    )
    assert "!secret" not in text
    hass.bus.async_fire("go")
    await settle(hass)
    assert names(calls) == ["new", "two\nlines\n"]


def test_add_and_remove_on_one_line(tmp_path: Path):
    path = tmp_path / "flows.yaml"
    path.write_text(SHORT)
    flow = {"s": OLD["flow"]["s"] | {"next": "on"}, "on": {"stop": "Klaar", "error": 1}}
    save_flow(str(tmp_path), OLD, {**OLD, "flow": flow})
    assert path.read_text() == (
        '[{id: a, flow: {s: {trigger: event, event_type: x, next: "on"},'
        ' "on": {stop: "Klaar", error: 1}}}]'
    )


async def test_change_properties(hass: HomeAssistant, setup: Path):
    links = links_of(hass)
    assert config_of(hass)["properties"] == {"alias": "One"}
    properties = {"alias": "Two", "mode": "queued", "max": 3}
    assert await save(hass, links, properties=properties) is None
    assert "  alias: Two\n  mode: queued\n  max: 3\n  flow:\n" in setup.read_text()
    assert hass.states.get("flow.one").attributes["friendly_name"] == "Two"

    assert await save(hass, links, properties={"alias": "One"}) is None
    assert setup.read_text() == FILE
    assert "mode" in await save(hass, links, properties={"mode": "often"})
    assert "Not a property: id" in await save(hass, links, properties={"id": "x"})
    assert setup.read_text() == FILE


NEW_NODES = {
    "start": {"links": {"next": ["a"]}, "settings": START},
    "a": {"links": {}, "settings": {"action": "test.mark", "data": {"name": "new"}}},
}


async def create(
    hass: HomeAssistant,
    alias: str = "Other",
    nodes: dict[str, Any] | None = None,
    **properties: dict[str, Any],
):
    """Make a flow as the panel does."""
    return await command(
        hass,
        api.websocket_create,
        nodes=nodes or NEW_NODES,
        properties={"alias": alias, **properties},
        layout={"start": [0, 0], "a": [320, 0]},
    )


async def test_create_a_flow(hass: HomeAssistant, setup: Path):
    calls = async_mock_service(hass, "test", "mark")
    # The id is taken already, by a flow without a name.
    assert await create(hass) == {"flow_id": "other_2"}
    text = setup.read_text()
    assert text.startswith(FILE)
    assert "- id: other_2\n  alias: Other\n  flow:\n" in text
    assert text.endswith("\n  layout:\n    start: [0, 0]\n    a: [320, 0]\n")
    hass.bus.async_fire("go")
    await settle(hass)
    assert "new" in names(calls)

    assert await create(hass, "!") == {"flow_id": "unknown"}
    assert await create(hass, "Off", initial_state=False) == {"flow_id": "off"}
    assert hass.states.get("flow.off").state == "off"
    text = setup.read_text()
    assert "no trigger" in await create(hass, nodes={"a": NEW_NODES["a"]})
    assert setup.read_text() == text


async def test_delete_a_flow(hass: HomeAssistant, setup: Path):
    version = config_of(hass)["version"]
    gone = {"flow_id": "one", "version": version}
    old = {**gone, "version": "old"}
    assert "in the meantime" in await command(hass, api.websocket_delete, **old)
    assert await command(hass, api.websocket_delete, **gone) is None
    head, tail = FILE.index("- id: one"), FILE.index("\n# At the end")
    assert setup.read_text() == FILE[:head] + FILE[tail:]
    assert hass.states.get("flow.one") is None

    # The last one, after which a new one can be added.
    gone = ask(hass, api.websocket_config, flow_id="other")
    gone = {"flow_id": "other", "version": gone["version"]}
    assert await command(hass, api.websocket_delete, **gone) is None
    assert setup.read_text() == "# My flows\n\n\n# At the end\n"
    assert not hass.states.async_all("flow")
    assert await create(hass, "One") == {"flow_id": "one"}
    assert setup.read_text().startswith("# My flows\n# At the end\n- id: one\n")


async def test_a_new_flow_is_on_whatever_was_there_before(
    hass: HomeAssistant, setup: Path
):
    target = {"entity_id": "flow.one"}
    await hass.services.async_call(DOMAIN, "turn_off", target, blocking=True)
    gone = {"flow_id": "one", "version": config_of(hass)["version"]}
    assert await command(hass, api.websocket_delete, **gone) is None
    assert await create(hass, "One") == {"flow_id": "one"}
    assert hass.states.get("flow.one").state == "on"


@pytest.mark.parametrize(
    ("text", "result"),
    [
        (SHORT, "[]"),
        (SHORT[:-1] + ", {id: b}]", "[{id: b}]"),
        ("- id: z\n" + SHORT[1:-1].join(["- ", ""]), "- id: z\n"),
    ],
)
def test_delete_from_other_ways_to_write(tmp_path: Path, text: str, result: Any):
    path = tmp_path / "flows.yaml"
    path.write_text(text)
    save_flow(str(tmp_path), OLD, None)
    assert path.read_text() == result


async def test_a_copied_node_does_not_show_a_secret(hass: HomeAssistant, setup: Path):
    copy = {"action": "test.mark", "data": {"name": "very-secret"}}
    links = {**links_of(hass), "copy": {}}
    error = await save(hass, links, settings={"copy": copy})
    assert 'secret "door"' in error
    assert setup.read_text() == FILE


async def test_a_place_can_look_like_a_secret(hass: HomeAssistant, setup: Path):
    (setup.parent / "secrets.yaml").write_text("door: very-secret\ncode: 1200\n")
    layout = {node_id: [1200, 0] for node_id in links_of(hass)}
    assert await save(hass, links_of(hass), layout=layout) is None


async def test_the_text_of_a_flow(hass: HomeAssistant, setup: Path):
    async def text(**msg: Any) -> str:
        result = await command(hass, api.websocket_yaml, **msg)
        return result["yaml"] if isinstance(result, dict) else result

    # As somebody wrote it, and only this flow.
    now = await text(flow_id="one")
    begin = FILE.index("- id: one")
    assert now == FILE[begin : FILE.index("\n\n# At the end")] + "\n"
    assert await text(flow_id="other") == FILE[len("# My flows\n") : begin - 1]
    assert "!secret door" in now
    assert "nope" in await text(flow_id="nope")

    # With changes, it is what saving will write. Nothing is written yet.
    links = {**links_of(hass), "new": {}}
    nodes: dict[str, Any] = {key: {"links": item} for key, item in links.items()}
    nodes["new"]["settings"] = {"delay": 5}
    nodes["c"]["settings"] = {"delay": 1}
    change = {
        "flow_id": "one",
        "version": config_of(hass)["version"],
        "nodes": nodes,
        "properties": {"alias": "Two"},
        "layout": {"start": [0, 20]},
    }
    changed = await text(**change)
    assert setup.read_text() == FILE
    assert "alias: Two" in changed
    assert "# look first" in changed
    assert await command(hass, api.websocket_save, **change) is None
    assert changed in setup.read_text()
    assert await text(flow_id="one") == changed
    assert "in the meantime" in await text(**{**change, "version": "old"})

    # What cannot be saved because it shows a secret is not shown either.
    change["version"] = config_of(hass)["version"]
    nodes["new"]["settings"] = {"action": "test.mark", "data": {"a": "very-secret"}}
    assert 'secret "door"' in await text(**change)


async def test_the_text_of_a_new_flow(hass: HomeAssistant, setup: Path):
    # Without a trigger it cannot be saved, but somebody is still working on it.
    new = {"nodes": {"a": {"links": {}, "settings": {"delay": 5}}}}
    properties = {"alias": "Other"}
    result = await command(
        hass, api.websocket_yaml, properties=properties, layout={"a": [0, 20]}, **new
    )
    assert result["yaml"] == (
        "- id: other_2\n  alias: Other\n  flow:\n    a:\n      delay: 5\n"
        "  layout:\n    a: [0, 20]\n"
    )
    empty = await command(hass, api.websocket_yaml, nodes={}, properties=properties)
    assert empty["yaml"] == "- id: other_2\n  alias: Other\n  flow: {}\n"


def test_the_text_of_a_flow_on_one_line(tmp_path: Path):
    text = "[{id: a, flow: {t: {trigger: x}}}, {id: b, flow: {t: {trigger: y}}}]\n"
    (tmp_path / "flows.yaml").write_text(text)
    old = load_flows_file(str(tmp_path))[1]
    assert flow_text(str(tmp_path), old, old) == "- {id: b, flow: {t: {trigger: y}}}\n"
