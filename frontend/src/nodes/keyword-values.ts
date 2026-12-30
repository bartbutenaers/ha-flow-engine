/**
 * Which settings of triggers and conditions can be clicked on the drawing, by keyword.
 *
 * These are the older ones, that Home Assistant has only long sentences for. All others
 * have the name and fields that Home Assistant gives them, see `values/purpose.ts`.
 */

import { list, stateText } from "../format.ts";
import { text } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import { durationAt, entitiesAt } from "../values/common.ts";
import type { Side } from "../values/descriptions.ts";
import { deviceValues } from "../values/device.ts";
import { purposeValues } from "../values/purpose.ts";
import { type Value, valueAt, type Values } from "../values/value.ts";

type Find = (hass: Hass, config: Settings) => Value[] | Values;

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

const holds = (hass: Hass, config: Settings): Value[] =>
  "for" in config ? [durationAt(hass, config, ["for"], "value_for")] : [];

/** Some keywords are for both. Then the settings tell which one this is. */
const partOf = (config: Settings) =>
  "condition" in config ? "condition" : "trigger";

const KEYWORDS: Record<string, Find> = {
  state: (hass, config) => [
    entitiesAt(hass, config, ["entity_id"]),
    stateAt(hass, config, partOf(config) === "condition" ? "state" : "to"),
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
  device: (hass, config) => deviceValues(hass, partOf(config), config),
  mqtt: (_hass, config) => plainText(config, "topic", "Topic"),
};

export function keywordValues(
  hass: Hass,
  side: Side,
  keyword: string,
  config: Settings
): Values {
  // Only our own keys. Every object also has some of its own, such as `constructor`.
  if (!Object.hasOwn(KEYWORDS, keyword)) {
    return purposeValues(hass, side, keyword, config);
  }
  const found = KEYWORDS[keyword]!(hass, config);
  return Array.isArray(found) ? { values: found } : found;
}
