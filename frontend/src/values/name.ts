/** The name that somebody gave a node. It is in every node, whatever type it is. */

import { nodeTitle } from "../explain.ts";
import { text } from "../strings/index.ts";
import type { FlowNode, Hass } from "../types.ts";
import type { Value } from "./value.ts";

export function nameValue(hass: Hass, id: string, node: FlowNode): Value {
  const { alias, ...rest } = node.config;
  return {
    name: "alias",
    label: text(hass.language, "name"),
    shown: nodeTitle(id, node),
    // Without a name the node shows its id, so that is in the empty field.
    selector: {
      text: { placeholder: nodeTitle(id, { ...node, config: rest }) },
    },
    value: alias ?? "",
    // First, because that reads best in flows.yaml.
    change: (next) => (next ? { alias: next, ...rest } : rest),
  };
}
