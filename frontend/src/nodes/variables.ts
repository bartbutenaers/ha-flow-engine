import { mdiVariable } from "@mdi/js";

import { isObject } from "../format.ts";
import { guess, plain } from "../values/common.ts";
import { valueAt } from "../values/value.ts";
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
  values: (hass, config) => ({
    values: Object.entries(
      isObject(config["variables"]) ? config["variables"] : {}
    ).map(([name, value]) =>
      valueAt(config, ["variables", name], {
        label: name,
        shown: plain(hass, value),
        named: true,
        selector: guess(value),
      })
    ),
  }),
  explain: (hass, _node, step) => explainStep(hass, step),
};
