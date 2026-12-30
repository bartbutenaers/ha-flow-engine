/**
 * What a device can do, or tell, such as "Turn on Desk lamp" or a button that is pressed.
 *
 * Integrations give these to a device, with a sentence of their own. There is nothing to
 * click in that sentence, because another device has other sentences. So for that, people
 * use the sidebar. Settings that come along, such as for how long, can be clicked.
 */

import { entityName } from "../format.ts";
import type { Hass, Settings } from "../types.ts";
import { deviceName, durationAt, guess, plain } from "./common.ts";
import { words } from "./field.ts";
import { valueAt, type Values } from "./value.ts";

/** What the sentence is made of, and what every node can have. The rest is a setting. */
const NO_VALUES = [
  ...["trigger", "platform", "condition", "device_id", "domain", "entity_id"],
  ...["type", "subtype", "metadata", "id", "alias", "enabled"],
];

export function deviceValues(
  hass: Hass,
  part: "trigger" | "condition" | "action",
  config: Settings
): Required<Values> {
  const key = `component.${String(config["domain"])}.device_automation`;
  const type = String(config["type"] ?? "");
  const subtype = String(config["subtype"] ?? "");
  // Home Assistant often keeps a code here instead of the id of the entity. The name of
  // the device then says the same.
  const entity = String(config["entity_id"]);
  const sentence = hass.localize?.(`${key}.${part}_type.${type}`, {
    entity_name: hass.states[entity]
      ? entityName(hass, entity)
      : deviceName(hass, config["device_id"]),
    subtype:
      hass.localize(`${key}.${part}_subtype.${subtype}`) || words(subtype),
  });
  const plainly = [words(type), words(subtype)].filter(Boolean).join(" ");
  return {
    lead: sentence || `${deviceName(hass, config["device_id"])}: ${plainly}`,
    apart: true,
    values: Object.keys(config)
      .filter((name) => !NO_VALUES.includes(name))
      .map((name) =>
        name === "for"
          ? durationAt(hass, config, [name], "value_for")
          : valueAt(config, [name], {
              label:
                hass.localize?.(`${key}.extra_fields.${name}`) || words(name),
              shown: plain(hass, config[name]),
              named: true,
              selector: guess(config[name]),
            })
      ),
  };
}
