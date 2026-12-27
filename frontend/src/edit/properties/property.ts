/** A property of a whole flow. Every property is a file of its own. */

import type { TextKey } from "../../strings/index.ts";
import type { Settings } from "../../types.ts";

export type Say = (key: TextKey) => string;

export interface Property {
  name: string;
  /** What the integration does without it, see `_FLOW_SCHEMA` in config.py. */
  usual?: unknown;
  required?: boolean;
  /** Shown under `More`, because few people need it. */
  more?: boolean;
  /**
   * If it is shown, given the other values. `max` for example only means something with
   * some modes.
   */
  shows?(form: Settings): boolean;
  /** As in Home Assistant, see https://www.home-assistant.io/docs/blueprint/selectors/ */
  selector(say: Say): Record<string, unknown>;
  /** From flows.yaml to the form, and back, when that is not the same. */
  read?(value: unknown): unknown;
  write?(value: unknown): unknown;
}

/** A list to choose from. The texts are in `strings/`, such as `mode_single`. */
export const choices = (say: Say, name: string, values: string[]) => ({
  select: {
    mode: "dropdown",
    options: values.map((value) => ({
      value,
      label: say(`${name}_${value}` as TextKey),
    })),
  },
});

export const numberTo = (max: number) => ({
  number: { min: 1, max, mode: "box" },
});
