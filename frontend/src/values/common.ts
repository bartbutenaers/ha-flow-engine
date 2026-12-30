/** Values that several types of nodes have: entities, a duration, and a list of settings. */

import {
  delaySeconds,
  duration,
  entityName,
  isObject,
  list,
} from "../format.ts";
import { text } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import { read, type Value, valueAt } from "./value.ts";

/** The names of two entities, or the first one and how many more there are. */
function short(names: string[]): string {
  const [first, ...others] = names;
  return others.length > 1
    ? `${first} +${others.length}`
    : names.filter(Boolean).join(", ");
}

/** The entities that a trigger or condition looks at. It is there also without any. */
export function entitiesAt(
  hass: Hass,
  config: Settings,
  path: string[]
): Value {
  const now = read(config, path);
  const value = valueAt(config, path, {
    label: text(hass.language, "value_entity"),
    shown: short(list(now).map((id) => entityName(hass, id))),
    selector: { entity: { multiple: true } },
  });
  return {
    ...value,
    value: list(now),
    // One entity is written without a list, as people do in YAML.
    change: (next) =>
      value.change(list(next).length > 1 ? next : list(next)[0]),
  };
}

/** The id of a device is a long code, so without a name there is nothing to show. */
export function deviceName(hass: Hass, id: unknown): string {
  const device = hass.devices?.[String(id)];
  return device?.name_by_user || device?.name || "…";
}

/** What an action works on: entities, but also areas, devices or labels. */
export function targetAt(
  hass: Hass,
  config: Settings,
  selector: Settings = {}
): Value {
  const target = isObject(config["target"]) ? config["target"] : {};
  const names = [
    ...list(target["entity_id"]).map((id) => entityName(hass, id)),
    ...list(target["device_id"]).map((id) => deviceName(hass, id)),
    ...list(target["area_id"]).map(
      (id) => hass.areas?.[String(id)]?.name ?? String(id)
    ),
    ...[...list(target["floor_id"]), ...list(target["label_id"])].map(String),
  ];
  const templated = typeof config["target"] === "string";
  return valueAt(config, ["target"], {
    label: text(hass.language, "value_target"),
    shown: short(names),
    selector: { target: selector },
    ...(!templated && { value: target }),
  });
}

/** How long something takes, such as `for` or `timeout`. */
export function durationAt(
  hass: Hass,
  config: Settings,
  path: string[],
  words: "value_for" | "value_timeout" | "value_duration"
): Value {
  const seconds = delaySeconds(read(config, path));
  const length = seconds === undefined ? "…" : duration(hass, seconds);
  return valueAt(config, path, {
    label: text(
      hass.language,
      words === "value_timeout" ? "timeout" : "duration"
    ),
    shown: text(hass.language, words, { duration: length }),
    selector: { duration: {} },
  });
}

/** The field for a value that nobody described: a switch, a number or a text. */
export function guess(value: unknown): Settings {
  if (typeof value === "boolean") return { boolean: {} };
  if (typeof value === "number") {
    return { number: { mode: "box", step: "any" } };
  }
  if (typeof value === "string") return { text: {} };
  return { object: {} };
}

/** A value in a few words. */
export function plain(hass: Hass, value: unknown): string {
  if (typeof value === "boolean") {
    return text(hass.language, value ? "yes" : "no");
  }
  const all = list(value);
  return all.some((item) => typeof item === "object") || !all.length
    ? "…"
    : all.join(", ");
}
