/**
 * Which settings of triggers and conditions can be clicked on the drawing, by keyword.
 *
 * A keyword that is not here has what most of them have: entities, and for how long. So a
 * new one in Home Assistant works at once.
 */

import { isObject, list, stateText } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import { durationAt, entitiesAt, targetAt } from "../values/common.ts";
import { type Value, valueAt } from "../values/value.ts";

type Find = (hass: Hass, config: Settings) => Value[];

/** `to` of a trigger, or `state` of a condition. The field offers the states it can have. */
function stateAt(hass: Hass, config: Settings, key: "to" | "state"): Value {
  const entities = list(config["entity_id"]).map(String);
  const attribute = config["attribute"];
  const known = attribute === undefined ? entities[0] : undefined;
  const states = list(config[key]);
  return valueAt(config, [key], {
    label: text(hass.language, `value_${key}`),
    shown: states.map((state) => stateText(hass, known, state)).join(", "),
    selector: {
      state: {
        entity_id: entities,
        ...(attribute !== undefined && { attribute }),
        multiple: Array.isArray(config[key]),
      },
    },
  });
}

/** `above` or `below`. This can also be an entity, and that is for the sidebar. */
function limitAt(hass: Hass, config: Settings, key: "above" | "below") {
  if (typeof config[key] !== "number") return [];
  return [
    valueAt(config, [key], {
      label: text(hass.language, `value_${key}`),
      shown: text(hass.language, key, { limit: String(config[key]) }),
      selector: { number: { mode: "box", step: "any" } },
    }),
  ];
}

/** A time such as 22:00:00. A time can also be an entity, and that is for the sidebar. */
function timeAt(hass: Hass, config: Settings, key: "at" | "after" | "before") {
  const time = config[key];
  if (typeof time !== "string" || !/^\d\d?:\d\d(:\d\d)?$/.test(time)) return [];
  const label = text(hass.language, `value_${key}`);
  const short = time.replace(/^(\d\d?:\d\d):00$/, "$1");
  return [
    valueAt(config, [key], {
      label,
      shown: `${label.toLowerCase()} ${short}`,
      selector: { time: {} },
    }),
  ];
}

const plainText = (config: Settings, key: string, label: string): Value[] =>
  typeof config[key] === "string"
    ? [
        valueAt(config, [key], {
          label,
          shown: config[key],
          selector: { text: {} },
        }),
      ]
    : [];

const holds: Find = (hass, config) =>
  "for" in config ? [durationAt(hass, config, ["for"], "value_for")] : [];

const KEYWORDS: Record<string, Find> = {
  state: (hass, config) => [
    entitiesAt(hass, config, ["entity_id"]),
    stateAt(hass, config, "condition" in config ? "state" : "to"),
    ...holds(hass, config),
  ],
  numeric_state: (hass, config) => [
    entitiesAt(hass, config, ["entity_id"]),
    ...limitAt(hass, config, "above"),
    ...limitAt(hass, config, "below"),
    ...holds(hass, config),
  ],
  time: (hass, config) => [
    ...timeAt(hass, config, "at"),
    ...timeAt(hass, config, "after"),
    ...timeAt(hass, config, "before"),
  ],
  sun: (hass, config) => {
    const event = config["event"];
    if (typeof event !== "string") return [];
    const options = (["sunrise", "sunset"] as const).map((value) => ({
      value,
      label: text(hass.language, value),
    }));
    return [
      valueAt(config, ["event"], {
        label: text(hass.language, "value_event"),
        shown: options.find(({ value }) => value === event)?.label ?? event,
        selector: { select: { options } },
      }),
    ];
  },
  event: (hass, config) =>
    plainText(config, "event_type", text(hass.language, "value_event")),
  mqtt: (_hass, config) => plainText(config, "topic", "Topic"),
};

/** The newer keywords, such as `light.turned_on`, have a target and options. */
const usual: Find = (hass, config) => {
  const options = isObject(config["options"]) ? config["options"] : {};
  return [
    ...("entity_id" in config ? [entitiesAt(hass, config, ["entity_id"])] : []),
    ...("target" in config ? [targetAt(hass, config)] : []),
    ...("for" in options
      ? [durationAt(hass, config, ["options", "for"], "value_for")]
      : []),
    ...holds(hass, config),
  ];
};

export function keywordValues(
  hass: Hass,
  keyword: string,
  config: Settings
): Value[] {
  // Only our own keys. Every object also has some of its own, such as `constructor`.
  const find = Object.hasOwn(KEYWORDS, keyword) ? KEYWORDS[keyword]! : usual;
  return find(hass, config);
}
