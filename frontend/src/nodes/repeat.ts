import { mdiRepeat } from "@mdi/js";

import { isObject, list } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Settings } from "../types.ts";
import { valueAt } from "../values/value.ts";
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
  // A loop with `while` or `until` is made in a flow with a condition, and a connection
  // back.
  refuses: (config) =>
    "while" in timesOf(config) || "until" in timesOf(config)
      ? "repeat"
      : undefined,

  /**
   * The dialog of Home Assistant gives a loop with steps inside. In a flow those are
   * other nodes, so take them out.
   */
  clean(config) {
    if (!isObject(config["repeat"])) return config;
    const { sequence: _, ...times } = config["repeat"];
    return { ...config, repeat: times };
  },

  /**
   * The editor of Home Assistant always wants steps inside a loop, so this has fields
   * of our own.
   */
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

  values(hass, config) {
    const { count } = timesOf(config);
    if (typeof count !== "number") return { values: [] };
    const value = valueAt(config, ["repeat", "count"], {
      label: text(hass.language, "repeat_times"),
      shown: text(hass.language, "repeat_count", { count: String(count) }),
      selector: { number: { min: 0, mode: "box" } },
    });
    // Without a number it counts the rounds, and still is a loop.
    const change = (next: unknown) =>
      next === undefined ? { ...config, repeat: null } : value.change(next);
    return { values: [{ ...value, change }] };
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
