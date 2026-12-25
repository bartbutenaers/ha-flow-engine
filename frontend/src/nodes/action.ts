import { mdiPlay } from "@mdi/js";

import { clock, isObject } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Hass, Step } from "../types.ts";
import { names } from "./keywords.ts";
import type { NodeKind } from "./kind.ts";

/** These hold other steps or triggers. */
const TREES = ["if", "choose", "parallel", "sequence", "triggers"];
/** Settings that every step can have, so they say nothing about it. */
const COMMON = ["alias", "enabled"];

/** How a step of Home Assistant went, also for other types that are one. */
export function explainStep(hass: Hass, step: Step): string {
  const time = clock(hass, step.started);
  if (step.outcome === "running") {
    return text(hass.language, "busy_since", { time });
  }
  if (step.outcome === "stopped") return text(hass.language, "timed_out");
  return text(hass.language, "done_at", { time });
}

/** Everything that no other type knows, so a new action works at once. */
export const action: NodeKind = {
  type: "action",
  label: "type_action",
  icon: mdiPlay,
  color: "var(--primary-color, #03a9f4)",
  matches: () => true,
  ports: () => ["next", "on_error"],
  runs: true,
  editor: "action",
  refuses: (config) => TREES.find((key) => key in config),
  nameOf: (config) => ["event", "scene"].find((key) => key in config),

  describe(hass, config) {
    const name = config["action"] ?? config["service"];
    if (typeof name === "string") {
      const target = isObject(config["target"])
        ? config["target"]["entity_id"]
        : undefined;
      return [name, names(hass, target)].filter(Boolean).join(" · ");
    }
    return Object.keys(config).find((key) => !COMMON.includes(key)) ?? "";
  },
  explain: (hass, _node, step) => explainStep(hass, step),
};
