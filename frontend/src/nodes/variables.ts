import { mdiVariable } from "@mdi/js";

import { explainStep } from "./action.ts";
import type { NodeKind } from "./kind.ts";

export const variables: NodeKind = {
  type: "variables",
  label: "type_variables",
  icon: mdiVariable,
  color: "var(--quiet)",
  // An action can also have them.
  matches: (config) => "variables" in config && !("action" in config),
  ports: () => ["next", "on_error"],
  editor: "action",
  describe: (_hass, config) =>
    Object.keys(config["variables"] ?? {}).join(", "),
  explain: (hass, _node, step) => explainStep(hass, step),
};
