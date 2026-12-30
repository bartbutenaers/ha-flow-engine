/**
 * The values of an action, such as the brightness for `light.turn_on`.
 *
 * Home Assistant describes the fields of every action, also those of integrations that we
 * never heard of. So all of them work here, with the right field and a translated name.
 */

import { isObject } from "../format.ts";
import type { Hass, ServiceField, Settings } from "../types.ts";
import { guess, targetAt } from "./common.ts";
import { shownAs, words } from "./field.ts";
import { type Value, valueAt, type Values } from "./value.ts";

/** Some actions have their fields in groups, such as the advanced ones of a light. */
const flat = (fields: Record<string, ServiceField> = {}) =>
  Object.entries(fields).flatMap(([key, field]): [string, ServiceField][] =>
    field.fields ? Object.entries(field.fields) : [[key, field]]
  );

/** What Home Assistant calls an action: "Turn on light" for `light.turn_on`. */
export function serviceName(hass: Hass, action: string): string | undefined {
  const [domain = "", service = ""] = action.split(".", 2);
  return (
    hass.localize?.(`component.${domain}.services.${service}.name`) ||
    hass.services?.[domain]?.[service]?.name ||
    undefined
  );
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
      shown: shownAs(hass, selector, data[name], domain),
      named: true,
      selector,
    });
  });
  const aimed = "target" in config || Boolean(known?.target);
  return {
    // With a target it reads as a sentence: "Turn on [Kitchen lamp]".
    lead: serviceName(hass, action) ?? (aimed ? words(service) : action),
    values: aimed
      ? [targetAt(hass, config, known?.target ?? {}), ...values]
      : values,
  };
}
