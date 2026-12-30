import { mdiFlash } from "@mdi/js";

import { clock, entityName, stateText } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Settings } from "../types.ts";
import { keywordValues } from "./keyword-values.ts";
import { describeKeyword } from "./keywords.ts";
import type { NodeKind } from "./kind.ts";

const keywordOf = (config: Settings) =>
  String(config["trigger"] ?? config["platform"]);

export const trigger: NodeKind = {
  type: "trigger",
  label: "type_trigger",
  icon: mdiFlash,
  color: "var(--amber-color, #c77700)",
  starts: true,
  matches: (config) => "trigger" in config || "platform" in config,
  ports: () => ["next"],
  editor: "trigger",
  // Several triggers in one node. That is refused, because each has to be a node of its
  // own.
  describe: (hass, config) =>
    describeKeyword(hass, "triggers", keywordOf(config), config),
  values: (hass, config) =>
    keywordValues(hass, "triggers", keywordOf(config), config),

  explain(hass, _node, step) {
    const time = clock(hass, step.started);
    const detail = step.details["trigger"];
    if (!detail || detail["platform"] === null) {
      return text(hass.language, "manual", { time });
    }
    const entity = detail["entity_id"];
    const state = detail["to_state"];
    if (typeof entity === "string" && state !== undefined && state !== null) {
      return text(hass.language, "became", {
        name: entityName(hass, entity),
        state: stateText(hass, entity, state),
        time,
      });
    }
    return text(hass.language, "fired", { time });
  },
};
