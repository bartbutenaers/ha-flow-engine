/**
 * Describe triggers and conditions, by their keyword.
 *
 * A keyword that is not here is described with what most of them have, so a new one in
 * Home Assistant works at once. Add it when there is something better to say.
 */

import { entityName, isObject, limits, list, stateText } from "../format.ts";
import type { Hass, Settings } from "../types.ts";

type Describe = (hass: Hass, config: Settings, entities: string) => string;

const KEYWORDS: Record<string, Describe> = {
  numeric_state: (hass, config, entities) =>
    `${entities} ${limits(hass, config["above"], config["below"])}`,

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
  return [keyword.replaceAll("_", " "), entities, values.join(", ")]
    .filter(Boolean)
    .join(" · ");
}

export const names = (hass: Hass, ids: unknown): string =>
  list(ids)
    .map((id) => entityName(hass, id))
    .join(", ");
