/**
 * One value of a node that people can click on the drawing, such as "10 min" of a wait.
 *
 * A click opens a small window with only that value in it. The sidebar still has all
 * settings of the node.
 */

import { isObject } from "../format.ts";
import type { Settings } from "../types.ts";

export interface Value {
  /** Where it is in the settings, such as `data.message`. No two in a node are the same. */
  name: string;
  /** Above the field in the small window. */
  label: string;
  /** What the button on the node says. Empty when nothing was chosen yet. */
  shown: string;
  /** For a value that says too little on its own: "Message" in front of "It is open". */
  named?: boolean;
  /** As in Home Assistant, see https://www.home-assistant.io/docs/blueprint/selectors/ */
  selector: Record<string, unknown>;
  value: unknown;
  /** Return the settings of the node with another value. */
  change(value: unknown): Settings;
}

/** The values of a node, and the words in front of them, such as "turn on". */
export interface Values {
  lead?: string;
  /** The words are a name, so they get a row of their own: "Light turned on". */
  apart?: boolean;
  values: Value[];
}

/** Read a setting inside other settings: `["data", "message"]`. */
export const read = (config: Settings, path: string[]): unknown =>
  path.reduce<unknown>(
    (inside, key) => (isObject(inside) ? inside[key] : undefined),
    config
  );

/**
 * Change a setting inside other settings. Without a value it is taken out, and so is
 * what is empty after that.
 */
export function write(
  config: Settings,
  [key, ...rest]: string[],
  value: unknown
): Settings {
  const old = config[key!];
  const next = rest.length
    ? write(isObject(old) ? old : {}, rest, value)
    : value;
  const { [key!]: _, ...others } = config;
  const empty = rest.length
    ? !Object.keys(next as Settings).length
    : next === undefined || next === "" || next === null;
  if (empty) return others;
  // An existing setting stays in its place, to keep flows.yaml in the same order.
  return { ...config, [key!]: next };
}

/** Text that Home Assistant works out while the flow runs, such as `{{ states('x') }}`. */
export const isTemplate = (value: unknown): value is string =>
  typeof value === "string" && /\{[{%#]/.test(value);

/** Make the value that is at one place in the settings. */
export function valueAt(
  config: Settings,
  path: string[],
  rest: Pick<Value, "label" | "shown" | "selector"> & Partial<Value>
): Value {
  const value = read(config, path);
  return {
    name: path.join("."),
    value,
    change: (next) => write(config, path, next),
    ...rest,
    // The usual field cannot hold a template.
    ...(isTemplate(value) && { selector: { template: {} }, shown: "{{ … }}" }),
  };
}
