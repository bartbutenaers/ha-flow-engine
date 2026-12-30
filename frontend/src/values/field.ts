/** Names and values of fields that Home Assistant describes, for actions and triggers. */

import {
  delaySeconds,
  duration,
  entityName,
  isObject,
  list,
} from "../format.ts";
import { text } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import { plain } from "./common.ts";

/** `new_field` reads better as "New field". */
export function words(name: string): string {
  const spaced = name.replaceAll("_", " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

type Show = (
  hass: Hass,
  value: unknown,
  options: Settings,
  domain: string
) => string;

/** A choice. Its name can be in the field, or in the translations of the integration. */
const choice: Show = (hass, value, { options, translation_key }, domain) => {
  const names = new Map(
    list(options)
      .filter(isObject)
      .map((option) => [option["value"], String(option["label"])])
  );
  const key = `component.${domain}.selector.${String(translation_key)}.options`;
  return list(value)
    .map(
      (item) =>
        (translation_key && hass.localize?.(`${key}.${String(item)}`)) ||
        (names.get(item) ?? String(item))
    )
    .join(", ");
};

/** A limit such as "above 50 %". It can also be the value of another entity. */
const threshold: Show = (hass, value) => {
  if (!isObject(value)) return "";
  const limit = (key: string) => {
    const part = isObject(value[key]) ? value[key] : {};
    if (part["active_choice"] === "entity" || "entity" in part) {
      return entityName(hass, part["entity"]);
    }
    const unit = part["unit_of_measurement"] ?? "";
    return `${String(part["number"] ?? "…")} ${String(unit)}`.trim();
  };
  const between = { from: limit("value_min"), to: limit("value_max") };
  switch (value["type"]) {
    case "above":
    case "below":
      return text(hass.language, value["type"], { limit: limit("value") });
    case "between":
    case "outside":
      return text(hass.language, value["type"], between);
    default:
      return text(hass.language, "any_change");
  }
};

/** A duration, that can also be before something: -10 min. */
const time: Show = (hass, value) => {
  const minus = typeof value === "string" && value.startsWith("-");
  const seconds = delaySeconds(minus ? value.slice(1) : value);
  if (seconds === undefined) return "…";
  const before = minus || seconds < 0;
  return `${before ? "-" : ""}${duration(hass, Math.abs(seconds))}`;
};

/** How to show the value of a field, by its type in Home Assistant. */
const SHOW: Record<string, Show> = {
  select: choice,
  numeric_threshold: threshold,
  duration: time,
  entity: (hass, value) =>
    list(value)
      .map((id) => entityName(hass, id))
      .join(", "),
};

/** A value as people read it: 40 %, or the name of a choice. */
export function shownAs(
  hass: Hass,
  selector: Settings,
  value: unknown,
  domain: string
): string {
  const [type = "", found] = Object.entries(selector)[0] ?? [];
  const options = isObject(found) ? found : {};
  if (Object.hasOwn(SHOW, type)) {
    return SHOW[type]!(hass, value, options, domain);
  }
  const unit = options["unit_of_measurement"];
  const shown = plain(hass, value);
  return typeof value === "number" && unit ? `${shown} ${String(unit)}` : shown;
}
