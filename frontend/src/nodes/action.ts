import { mdiPlay } from "@mdi/js";

import { clock } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Hass, Settings, Step } from "../types.ts";
import { targetAt } from "../values/common.ts";
import { serviceName, serviceValues } from "../values/service.ts";
import { isTemplate } from "../values/value.ts";
import type { NodeKind } from "./kind.ts";
import { stepValues } from "./step-values.ts";

/**
 * Steps with other steps or triggers inside. In a flow those are nodes with
 * connections, so these cannot be added.
 */
const TREES = ["if", "choose", "parallel", "sequence", "triggers"];
/**
 * Settings that every step can have. They do not tell what a step does, so do not use
 * them to describe it.
 */
const COMMON = ["alias", "enabled"];

/** For a step that we do not know: at least the setting that it is about. */
const unknown = (config: Settings): string =>
  Object.keys(config).find((key) => !COMMON.includes(key)) ?? "";

/** How a step of Home Assistant went, also for other types that are one. */
export function explainStep(hass: Hass, step: Step): string {
  const time = clock(hass, step.started);
  if (step.outcome === "running") {
    return text(hass.language, "busy_since", { time });
  }
  if (step.outcome === "stopped") return text(hass.language, "timed_out");
  return text(hass.language, "done_at", { time });
}

/**
 * Accepts everything that no other type does. So an action that is new in Home
 * Assistant works at once.
 */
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
      return [serviceName(hass, name) ?? name, targetAt(hass, config).shown]
        .filter(Boolean)
        .join(" · ");
    }
    const step = stepValues(hass, config);
    if (step) {
      const values = step.values.map(({ shown }) => shown);
      return [step.lead, ...values].filter(Boolean).join(" · ");
    }
    return unknown(config);
  },
  values(hass, config) {
    const name = config["action"] ?? config["service"];
    return typeof name === "string" && !isTemplate(name)
      ? serviceValues(hass, config, name)
      : (stepValues(hass, config) ?? { lead: unknown(config), values: [] });
  },
  explain: (hass, _node, step) => explainStep(hass, step),
};
