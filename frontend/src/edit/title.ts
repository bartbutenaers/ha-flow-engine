/**
 * The title above the settings of a node, as in the sidebar of the automation editor.
 *
 * It tells what kind of trigger, condition or action this is: "Numeric state", or
 * "Turn on light". The node itself has the name that somebody gave it.
 */

import { kindOf } from "../nodes/index.ts";
import { text } from "../strings/index.ts";
import type { FlowNode, Hass } from "../types.ts";
import { purposeName } from "../values/purpose.ts";
import { serviceName } from "../values/service.ts";
import type { Dialog } from "./dialogs.ts";

export function titleOf(hass: Hass, node: FlowNode): string {
  const { config } = node;
  const { editor, label } = kindOf(node);
  const own = text(hass.language, label);
  if (typeof editor === "function") return own;

  const side = `${editor}s` as `${Dialog}s`;
  const keyword =
    side === "triggers"
      ? (config["trigger"] ?? config["platform"])
      : side === "conditions"
        ? config["condition"]
        : (config["action"] ?? config["service"]);
  if (typeof keyword === "string") {
    const name =
      side === "actions"
        ? serviceName(hass, keyword)
        : purposeName(hass, side, keyword);
    if (name) return name;
  }
  // What an older one is called in the editor of Home Assistant. An action is known by
  // the setting that it has, such as `delay`.
  const words = typeof keyword === "string" ? [keyword] : Object.keys(config);
  const base = `ui.panel.config.automation.editor.${side}.type`;
  const found = words
    .map((word) => hass.localize?.(`${base}.${word}.label`))
    .find(Boolean);
  return found ?? (typeof keyword === "string" ? keyword : own);
}

/** Under the title: "Trigger", or "Action · Disabled". */
export function subtitleOf(hass: Hass, node: FlowNode): string {
  const { editor, label } = kindOf(node);
  return [
    // For our own types, such as Repeat, the title says this already.
    typeof editor === "function" ? "" : text(hass.language, label),
    node.enabled ? "" : text(hass.language, "disabled"),
  ]
    .filter(Boolean)
    .join(" · ");
}
