/**
 * The values of an action, such as the brightness for `light.turn_on`.
 *
 * Home Assistant describes the fields of every action, also those of integrations that we
 * never heard of. So all of them work here, with the right field and a translated name.
 */

import { isObject, list } from "../format.ts";
import type { Hass, ServiceField, Settings } from "../types.ts";
import { guess, plain, targetAt } from "./common.ts";
import { type Value, valueAt, type Values } from "./value.ts";

const words = (name: string) => {
  const spaced = name.replaceAll("_", " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
};

/** Some actions have their fields in groups, such as the advanced ones of a light. */
const flat = (fields: Record<string, ServiceField> = {}) =>
  Object.entries(fields).flatMap(([key, field]): [string, ServiceField][] =>
    field.fields ? Object.entries(field.fields) : [[key, field]]
  );

/** A value as people read it: 40 %, or the name of a choice. */
function shownAs(hass: Hass, selector: Settings, value: unknown): string {
  const [type, options] = Object.entries(selector)[0] ?? [];
  const known = isObject(options) ? options : {};
  if (type === "select") {
    const names = new Map(
      list(known["options"])
        .filter(isObject)
        .map((option) => [option["value"], String(option["label"])])
    );
    return list(value)
      .map((item) => names.get(item) ?? String(item))
      .join(", ");
  }
  const unit = known["unit_of_measurement"];
  const shown = plain(hass, value);
  return typeof value === "number" && unit ? `${shown} ${String(unit)}` : shown;
}

export function serviceValues(
  hass: Hass,
  config: Settings,
  action: string
): Values {
  const [domain = "", service = ""] = action.split(".", 2);
  const known = hass.services?.[domain]?.[service];
  const described = new Map(flat(known?.fields));
  const key = `component.${domain}.services.${service}`;
  const data = isObject(config["data"]) ? config["data"] : {};

  const values = Object.keys(data).map((name): Value => {
    const field = described.get(name);
    const selector = field?.selector ?? guess(data[name]);
    return valueAt(config, ["data", name], {
      label:
        hass.localize?.(`${key}.fields.${name}.name`) ||
        field?.name ||
        words(name),
      shown: shownAs(hass, selector, data[name]),
      named: true,
      selector,
    });
  });
  const aimed = "target" in config || Boolean(known?.target);
  return {
    // With a target it reads as a sentence: "Turn on [Kitchen lamp]".
    lead: aimed
      ? hass.localize?.(`${key}.name`) || known?.name || words(service)
      : action,
    values: aimed
      ? [targetAt(hass, config, known?.target ?? {}), ...values]
      : values,
  };
}
