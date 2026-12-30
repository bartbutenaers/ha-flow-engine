/**
 * Steps of Home Assistant that are not an action of an integration: sending an event,
 * turning on a scene, answering, and what a device can do.
 *
 * They have no name or description in Home Assistant that we can use, so those are here,
 * by the setting that makes them what they are.
 */

import { entityName, isObject } from "../format.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import { guess, plain } from "../values/common.ts";
import { deviceValues } from "../values/device.ts";
import { type Value, valueAt, type Values } from "../values/value.ts";

type Find = (hass: Hass, config: Settings) => Values;

/** The setting that the step is named after. Made empty it stays, or it is no step. */
function own(
  hass: Hass,
  config: Settings,
  key: string,
  label: TextKey,
  rest: Pick<Value, "shown" | "selector">
): Value {
  return {
    ...valueAt(config, [key], { label: text(hass.language, label), ...rest }),
    change: (next) => ({ ...config, [key]: next ?? "" }),
  };
}

const STEPS: Record<string, Find> = {
  event: (hass, config) => ({
    lead: text(hass.language, "step_event"),
    apart: true,
    values: [
      own(hass, config, "event", "value_event", {
        shown: String(config["event"] ?? ""),
        selector: { text: {} },
      }),
      ...Object.entries(
        isObject(config["event_data"]) ? config["event_data"] : {}
      ).map(([name, value]) =>
        valueAt(config, ["event_data", name], {
          label: name,
          shown: plain(hass, value),
          named: true,
          selector: guess(value),
        })
      ),
    ],
  }),
  scene: (hass, config) => ({
    lead: text(hass.language, "step_scene"),
    apart: true,
    values: [
      own(hass, config, "scene", "value_scene", {
        shown: config["scene"] ? entityName(hass, config["scene"]) : "",
        selector: { entity: { domain: "scene" } },
      }),
    ],
  }),
  set_conversation_response: (hass, config) => ({
    lead: text(hass.language, "step_response"),
    apart: true,
    values: [
      own(hass, config, "set_conversation_response", "value_response", {
        shown: String(config["set_conversation_response"] ?? ""),
        selector: { text: { multiline: true } },
      }),
    ],
  }),
  device_id: (hass, config) => deviceValues(hass, "action", config),
};

export function stepValues(hass: Hass, config: Settings): Values | undefined {
  const key = Object.keys(STEPS).find((name) => name in config);
  return key ? STEPS[key]!(hass, config) : undefined;
}
