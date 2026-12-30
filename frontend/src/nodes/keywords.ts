/**
 * Describe triggers and conditions, by their keyword.
 *
 * A keyword that is not here is described with the name and fields that Home Assistant
 * gives it, so a new one works at once. Add it when there is something better to say.
 */

import { entityName, isObject, limits, list, stateText } from "../format.ts";
import type { Hass, Settings } from "../types.ts";
import type { Side } from "../values/descriptions.ts";
import { deviceValues } from "../values/device.ts";
import { purposeValues } from "../values/purpose.ts";

type Describe = (hass: Hass, config: Settings, entities: string) => string;

const KEYWORDS: Record<string, Describe> = {
  numeric_state: (hass, config, entities) =>
    `${entities} ${limits(hass, config["above"], config["below"])}`,

  device: (hass, config) => {
    const part = "condition" in config ? "condition" : "trigger";
    const { lead, values } = deviceValues(hass, part, config);
    return [lead, ...values.map(({ shown }) => shown)].join(" · ");
  },

  state: (hass, config, entities) => {
    const first = list(config["entity_id"])[0] as string | undefined;
    const wanted = list(config["to"] ?? config["state"]);
    if (!wanted.length || wanted.some(isObject)) return entities;
    return `${entities}: ${wanted.map((value) => stateText(hass, first, value)).join(", ")}`;
  },
};

/**
 * For a keyword that is not above: which settings tell most about it, the best one
 * first.
 */
const TELLING = ["at", "event_type", "event", "topic", "id"];

export function describeKeyword(
  hass: Hass,
  side: Side,
  keyword: string,
  config: Settings
): string {
  const entities = names(hass, config["entity_id"]);
  // Only our own keys. Every object also has some of its own, such as `constructor`.
  if (Object.hasOwn(KEYWORDS, keyword)) {
    return KEYWORDS[keyword]!(hass, config, entities);
  }
  const extra = TELLING.map((key) => config[key]).find(
    (value) => value !== undefined && value !== null
  );
  const values = list(extra).filter((value) => !isObject(value));
  const purpose = purposeValues(hass, side, keyword, config);
  return [
    purpose.lead,
    ...purpose.values.map(({ shown }) => shown),
    values.join(", "),
  ]
    .filter(Boolean)
    .join(" · ");
}

const names = (hass: Hass, ids: unknown): string =>
  list(ids)
    .map((id) => entityName(hass, id))
    .join(", ");
