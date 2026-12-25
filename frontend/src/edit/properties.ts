/** Between the properties in flows.yaml and the form that shows them. */

import type { Settings } from "../types.ts";

/** What the integration does without a setting, see `_FLOW_SCHEMA` in config.py. */
const DEFAULTS: Settings = {
  mode: "single",
  max: 10,
  max_exceeded: "warning",
  max_steps: 1000,
  initial_state: "last",
};

/** The properties as the form wants them, with everything filled in. */
export function toForm(properties: Settings): Settings {
  const form = { ...DEFAULTS, ...properties };
  const state = properties["initial_state"];
  if (state !== undefined) form["initial_state"] = state ? "on" : "off";
  form["max_exceeded"] = String(form["max_exceeded"]).toLowerCase();
  return form;
}

/** Only what somebody chose goes in the file, so that stays easy to read. */
export function fromForm(old: Settings, form: Settings): Settings {
  const before = toForm(old);
  const result = { ...old };
  for (const key of new Set([...Object.keys(before), ...Object.keys(form)])) {
    const value = form[key];
    if (value === before[key]) continue;
    const empty = value === undefined || value === null || value === "";
    if (empty || value === DEFAULTS[key]) delete result[key];
    else result[key] = key === "initial_state" ? value === "on" : value;
  }
  return result;
}
