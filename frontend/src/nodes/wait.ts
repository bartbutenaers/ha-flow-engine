import { mdiTimerSand } from "@mdi/js";

import { clock, delaySeconds, duration, secondsBetween } from "../format.ts";
import { text } from "../strings/index.ts";
import { durationAt } from "../values/common.ts";
import { action, explainStep } from "./action.ts";
import type { NodeKind } from "./kind.ts";

const KEYS = ["delay", "wait_for_trigger", "wait_template"];

export const wait: NodeKind = {
  type: "wait",
  // Home Assistant calls this an action too.
  label: "type_action",
  icon: mdiTimerSand,
  color: action.color,
  matches: (config) => KEYS.some((key) => key in config),
  ports: (config) =>
    "timeout" in config && !("delay" in config)
      ? ["next", "else", "on_error"]
      : ["next", "on_error"],
  portText: { else: "late" },
  editor: "action",
  nameOf: (config) => KEYS.find((key) => key in config),

  describe(hass, config) {
    if (!("delay" in config)) return text(hass.language, "wait_event");
    const seconds = delaySeconds(config["delay"]);
    const length = seconds === undefined ? "…" : duration(hass, seconds);
    return text(hass.language, "wait", { duration: length });
  },
  values(hass, config) {
    if ("delay" in config) {
      const delay = durationAt(hass, config, ["delay"], "value_duration");
      // Without a delay this would not be a wait anymore.
      const change = (next: unknown) => ({ ...config, delay: next ?? 0 });
      const lead = text(hass.language, "step_wait");
      return { lead, values: [{ ...delay, change }] };
    }
    const late = "timeout" in config;
    return {
      lead: text(hass.language, "wait_event"),
      values: late
        ? [durationAt(hass, config, ["timeout"], "value_timeout")]
        : [],
    };
  },
  explain(hass, _node, step) {
    if (step.outcome === "no") return text(hass.language, "too_late");
    if (step.outcome === "running") {
      return text(hass.language, "waiting_since", {
        time: clock(hass, step.started),
      });
    }
    if (step.outcome === "stopped") return explainStep(hass, step);
    return text(hass.language, "waited", {
      duration: duration(hass, secondsBetween(step)),
    });
  },
};
