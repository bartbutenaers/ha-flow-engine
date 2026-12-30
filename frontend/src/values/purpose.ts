/**
 * The name and values of a trigger or condition, as Home Assistant itself calls them.
 *
 * Home Assistant gets more and more of them that say what they are for, such as
 * `light.turned_on`: "Light turned on". Every integration can bring its own, with a
 * translated name and a description of its fields. So we do not need to know them.
 */

import { delaySeconds, isObject } from "../format.ts";
import type { Hass, Settings } from "../types.ts";
import { durationAt, entitiesAt, guess, targetAt } from "./common.ts";
import { descriptionOf, type Side } from "./descriptions.ts";
import { shownAs, words } from "./field.ts";
import type { Value, Values } from "./value.ts";
import { valueAt } from "./value.ts";

/** Fields that most people never change, so they only stand in the way on a node. */
const QUIET = ["automation_behavior"];

/** Where the translations of a trigger or condition are. */
function keyOf(side: Side, keyword: string): string {
  // An integration with only one of them leaves out the second part: `zone`.
  const [domain = "", type = "_"] = keyword.split(".", 2);
  return `component.${domain}.${side}.${type}`;
}

/** What Home Assistant calls it, such as "Light turned on". */
export const purposeName = (
  hass: Hass,
  side: Side,
  keyword: string
): string | undefined =>
  hass.localize?.(`${keyOf(side, keyword)}.name`) || undefined;

export function purposeValues(
  hass: Hass,
  side: Side,
  keyword: string,
  config: Settings
): Required<Values> {
  const [domain = ""] = keyword.split(".", 1);
  const key = keyOf(side, keyword);
  const known = descriptionOf(side, keyword);
  const options = isObject(config["options"]) ? config["options"] : {};

  const field = (name: string): Value[] => {
    const path = ["options", name];
    if (name === "for") {
      // Home Assistant fills in zero, which means at once.
      return delaySeconds(options[name]) === 0
        ? []
        : [durationAt(hass, config, path, "value_for")];
    }
    const value = options[name];
    const selector = known?.fields?.[name]?.selector ?? guess(value);
    if (QUIET.some((quiet) => quiet in selector)) return [];
    return [
      valueAt(config, path, {
        label: hass.localize?.(`${key}.fields.${name}.name`) || words(name),
        shown: shownAs(hass, selector, value, domain),
        // "above 50 %" says enough on its own.
        named: !("numeric_threshold" in selector),
        selector,
      }),
    ];
  };

  return {
    lead:
      purposeName(hass, side, keyword) ?? words(keyword.replaceAll(".", " ")),
    apart: true,
    values: [
      ...("entity_id" in config
        ? [entitiesAt(hass, config, ["entity_id"])]
        : []),
      ...("target" in config || known?.target
        ? [targetAt(hass, config, known?.target ?? {})]
        : []),
      ...Object.keys(options).flatMap(field),
      ...("for" in config
        ? [durationAt(hass, config, ["for"], "value_for")]
        : []),
    ],
  };
}
