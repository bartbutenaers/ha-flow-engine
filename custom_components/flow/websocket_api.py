"""Commands for the Flows panel.

Home Assistant calls a function here when a browser sends a message with its type, such as
`flow/list`. In frontend/src, look for that type to see who sends it. The answer goes back
with `connection`.

Only for administrators, because a flow can control everything in the house.
"""

from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_connect
import probatio

from .config import LINKS, FlowConfig
from .const import CONF_LAYOUT, DATA_MANAGER, DOMAIN, LOGGER, SIGNAL_RUNS
from .editor import properties_of, settings_of, version_of
from .errors import FlowConfigError, describe
from .flows_file import to_yaml
from .importer import async_convert, async_list_automations
from .run_log import plain

if TYPE_CHECKING:
    from .entity import FlowEntity


def _send_error(
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
    err: Exception,
    code: str = websocket_api.ERR_NOT_SUPPORTED,
) -> None:
    """Tell what went wrong, so that the panel can translate it."""
    LOGGER.debug("Refused '%s' of the panel: %s", msg["type"], err)
    connection.send_error(msg["id"], code, **describe(err))


def _send_unknown_flow(
    connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Tell that a flow is not there."""
    err = FlowConfigError("unknown_flow", flow=msg["flow_id"])
    _send_error(connection, msg, err, websocket_api.ERR_NOT_FOUND)


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands. Called once, by async_setup in __init__.py."""
    websocket_api.async_register_command(hass, websocket_list)
    websocket_api.async_register_command(hass, websocket_runs)
    websocket_api.async_register_command(hass, websocket_subscribe)
    websocket_api.async_register_command(hass, websocket_automations)
    websocket_api.async_register_command(hass, websocket_convert)
    websocket_api.async_register_command(hass, websocket_import)
    websocket_api.async_register_command(hass, websocket_config)
    websocket_api.async_register_command(hass, websocket_save)
    websocket_api.async_register_command(hass, websocket_create)
    websocket_api.async_register_command(hass, websocket_yaml)
    websocket_api.async_register_command(hass, websocket_delete)


def _graph(flow: FlowConfig) -> dict[str, Any]:
    """Return the nodes and connections of a flow."""
    return {
        node.id: {
            "type": node.kind.name,
            "enabled": node.enabled,
            "links": node.links,
            "config": plain(flow.raw["flow"][node.key]),
        }
        for node in flow.nodes.values()
    }


def _describe(entity: FlowEntity) -> dict[str, Any]:
    """Return a flow for the frontend."""
    flow = entity.flow
    runs = entity.run_logs
    return {
        "flow_id": flow.id,
        "entity_id": entity.entity_id,
        "alias": flow.alias,
        "description": flow.raw.get("description"),
        "mode": flow.mode,
        "nodes": _graph(flow),
        "layout": plain(flow.raw.get(CONF_LAYOUT)),
        "last_run": runs[0].summary() if runs else None,
    }


@websocket_api.websocket_command({probatio.Required("type"): f"{DOMAIN}/list"})
@websocket_api.require_admin
@callback
def websocket_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send all flows, and what is wrong with those that did not load."""
    manager = hass.data[DATA_MANAGER]
    flows = [_describe(entity) for entity in manager.component.entities]
    connection.send_result(
        msg["id"],
        {
            "flows": sorted(flows, key=lambda flow: flow["alias"].casefold()),
            "problems": [
                {"flow_id": flow_id, "name": name, "error": describe(error)}
                for flow_id, (name, error) in manager.problems.items()
            ],
        },
    )


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/runs",
        probatio.Required("flow_id"): str,
    }
)
@websocket_api.require_admin
@callback
def websocket_runs(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the last runs of a flow, newest first."""
    for entity in hass.data[DATA_MANAGER].component.entities:
        if entity.flow.id == msg["flow_id"]:
            connection.send_result(
                msg["id"], [run.as_dict() for run in entity.run_logs]
            )
            return
    _send_unknown_flow(connection, msg)


@websocket_api.websocket_command({probatio.Required("type"): f"{DOMAIN}/subscribe"})
@websocket_api.require_admin
@callback
def websocket_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the id of a flow whenever one of its runs starts or ends."""

    @callback
    def changed(flow_id: str) -> None:
        """Pass it on. Called when an entity sends SIGNAL_RUNS."""
        connection.send_event(msg["id"], {"flow_id": flow_id})

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_RUNS, changed
    )
    connection.send_result(msg["id"])


@websocket_api.websocket_command({probatio.Required("type"): f"{DOMAIN}/automations"})
@websocket_api.require_admin
@callback
def websocket_automations(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the automations that could become a flow."""
    connection.send_result(msg["id"], async_list_automations(hass))


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/convert",
        probatio.Required("entity_id"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_convert(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send what an automation would look like, without adding it."""
    try:
        raw, flow = await async_convert(hass, msg["entity_id"])
        text = to_yaml(raw)
    except HomeAssistantError as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], {"nodes": _graph(flow), "yaml": text})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/import",
        probatio.Required("entity_id"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_import(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add an automation to flows.yaml, switched off."""
    try:
        flow_id = await hass.data[DATA_MANAGER].async_import(msg["entity_id"])
    except (HomeAssistantError, OSError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], {"flow_id": flow_id})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/config",
        probatio.Required("flow_id"): str,
    }
)
@websocket_api.require_admin
@callback
def websocket_config(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send the full settings of a flow to edit, `flow/list` shortens them."""
    for entity in hass.data[DATA_MANAGER].component.entities:
        if (flow := entity.flow).id == msg["flow_id"]:
            nodes = {
                node.id: settings_of(flow.raw["flow"][node.key])
                for node in flow.nodes.values()
            }
            result = {
                "version": version_of(flow.raw),
                "nodes": nodes,
                "properties": properties_of(flow.raw),
            }
            connection.send_result(msg["id"], result)
            return
    _send_unknown_flow(connection, msg)


_NODES = {
    str: {
        probatio.Required("links"): {probatio.In(LINKS): [str]},
        # Only when they changed, so the rest stays as it was written.
        probatio.Optional("settings"): dict,
    }
}
_LAYOUT = {str: probatio.All([int], probatio.Length(min=2, max=2))}


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/save",
        probatio.Required("flow_id"): str,
        probatio.Required("version"): str,
        probatio.Required("nodes"): _NODES,
        probatio.Optional("properties"): dict,
        probatio.Optional("layout"): _LAYOUT,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_save(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Change a flow, and where its nodes are."""
    try:
        await hass.data[DATA_MANAGER].async_save(
            msg["flow_id"],
            msg["version"],
            msg["nodes"],
            msg.get("properties"),
            msg.get("layout"),
        )
    except (HomeAssistantError, OSError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/create",
        probatio.Required("nodes"): _NODES,
        probatio.Required("properties"): dict,
        probatio.Optional("layout"): _LAYOUT,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_create(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a new flow."""
    try:
        flow_id = await hass.data[DATA_MANAGER].async_create(
            msg["nodes"], msg["properties"], msg.get("layout")
        )
    except (HomeAssistantError, OSError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], {"flow_id": flow_id})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/yaml",
        # Left out for a new flow.
        probatio.Optional("flow_id"): str,
        # The rest is only there when somebody changed something.
        probatio.Optional("version"): str,
        probatio.Optional("nodes"): _NODES,
        probatio.Optional("properties"): dict,
        probatio.Optional("layout"): _LAYOUT,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_yaml(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send a flow as it is in flows.yaml, or will be after saving. Changes nothing."""
    try:
        text = await hass.data[DATA_MANAGER].async_text(
            msg.get("flow_id"),
            msg.get("version"),
            msg.get("nodes"),
            msg.get("properties"),
            msg.get("layout"),
        )
    except (HomeAssistantError, OSError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"], {"yaml": text})


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{DOMAIN}/delete",
        probatio.Required("flow_id"): str,
        probatio.Required("version"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_delete(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Remove a flow."""
    try:
        await hass.data[DATA_MANAGER].async_delete(msg["flow_id"], msg["version"])
    except (HomeAssistantError, OSError) as err:
        _send_error(connection, msg, err)
        return
    connection.send_result(msg["id"])
