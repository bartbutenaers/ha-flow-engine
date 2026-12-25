/** A button that does one thing, with its shortcut. Every action is a file of its own. */

import type { TextKey } from "../strings/index.ts";

export interface Action<Context> {
  label: TextKey | ((context: Context) => TextKey);
  icon: string | ((context: Context) => string);
  /** Such as `ctrl+shift+z`. On a Mac, Command counts as `ctrl`. The first one is shown. */
  shortcuts?: string[];
  danger?: boolean;
  /** A number on the button. */
  count?(context: Context): number;
  /** For a button that switches something on and off. */
  pressed?(context: Context): boolean;
  /** Not there at all, such as on a phone. */
  hidden?(context: Context): boolean;
  enabled?(context: Context): boolean;
  run(context: Context): void;
}

/** Actions that belong together. Between two groups is a line. */
export type Group<Context> = Action<Context>[];

/** Something that is the same for all, or depends on the moment. */
export const now = <Context, Value>(
  value: Value | ((context: Context) => Value),
  context: Context
): Value =>
  typeof value === "function"
    ? (value as (context: Context) => Value)(context)
    : value;
