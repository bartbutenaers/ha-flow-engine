import { mdiRepeat } from "@mdi/js";

import { isObject, list } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Settings } from "../types.ts";
import type { NodeKind } from "./kind.ts";

const timesOf = (config: Settings): Settings =>
  isObject(config["repeat"]) ? config["repeat"] : {};

export const repeat: NodeKind = {
  type: "repeat",
  label: "type_repeat",
  icon: mdiRepeat,
  color: "var(--purple-color, #926bc7)",
  matches: (config) => "repeat" in config,
  ports: () => ["then", "else"],
  portText: { then: "again", else: "finished" },
  twoSided: true,
  add: { label: "add_repeat", config: { repeat: { count: 2 } } },
  // A loop with a condition is a condition and a connection back.
  refuses: (config) =>
    "while" in timesOf(config) || "until" in timesOf(config)
      ? "repeat"
      : undefined,

  /** The steps inside a loop are nodes of their own here. */
  clean(config) {
    if (!isObject(config["repeat"])) return config;
    const { sequence: _, ...times } = config["repeat"];
    return { ...config, repeat: times };
  },

  /** Home Assistant has no editor for a loop without the steps inside. */
  editor(config) {
    const times = timesOf(config);
    const simple = !("for_each" in times) && typeof times["count"] !== "string";
    if (!simple) {
      return [
        {
          label: "type_repeat",
          selector: { object: {} },
          value: times,
          change: (value) => ({ ...config, repeat: value }),
        },
      ];
    }
    return [
      {
        label: "repeat_times",
        selector: { number: { min: 0, mode: "box" } },
        value: times["count"],
        change: (value) => ({
          ...config,
          repeat: value === undefined ? null : { count: value },
        }),
      },
    ];
  },

  describe(hass, config) {
    const times = timesOf(config);
    if ("count" in times) {
      return text(hass.language, "repeat_count", {
        count: String(times["count"]),
      });
    }
    if ("for_each" in times) {
      const items = list(times["for_each"])
        .map((item) => (isObject(item) ? "…" : String(item)))
        .join(", ");
      return text(hass.language, "repeat_each", { items });
    }
    return text(hass.language, "repeat_endless");
  },

  explain(hass, _node, step) {
    const result = step.details["repeat"]?.result ?? {};
    const { index, count, item, finished } = result as Record<
      string,
      string | number
    >;
    if (finished) {
      return text(hass.language, "rounds_done", { count: count ?? 0 });
    }
    if (index === undefined) return "";
    const known = count !== undefined && count !== null;
    const key = !known
      ? "round"
      : item === undefined
        ? "round_of"
        : "round_item";
    const shown = isObject(item) || Array.isArray(item) ? "…" : (item ?? "");
    return text(hass.language, key, { index, count: count ?? "", item: shown });
  },
};
