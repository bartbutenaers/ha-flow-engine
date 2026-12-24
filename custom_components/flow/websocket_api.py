"""Commands for the Flows panel. Only for administrators."""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
import probatio

from .config import FlowConfig
from .const import CONF_LAYOUT, DATA_MANAGER, DOMAIN
from .run_log import plain

if TYPE_CHECKING:
    from .entity import FlowEntity


@callback
def async_register(hass: HomeAssistant) -> None:
    """Register the commands."""
    websocket_api.async_register_command(hass, websocket_list)
    websocket_api.async_register_command(hass, websocket_runs)


def _graph(flow: FlowConfig) -> dict[str, Any]:
    """Return the nodes and connections of a flow."""
    return {
        node.id: {
            "type": node.type,
            "enabled": node.enabled,
            "next": node.next,
            "then": node.then,
            "else": node.otherwise,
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
                {"flow_id": flow_id, "name": name, "error": error}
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
    connection.send_error(
        msg["id"], websocket_api.ERR_NOT_FOUND, f"There is no flow {msg['flow_id']}"
    )
