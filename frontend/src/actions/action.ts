/** A button that does one thing, with its shortcut. Every action is a file of its own. */

import type { TextKey } from "../strings/index.ts";
import type { Item } from "./menu.ts";

export interface Action<Context> {
  label: TextKey | ((context: Context) => TextKey);
  icon: string | ((context: Context) => string);
  /** Such as `ctrl+shift+z`. On a Mac, Command counts as `ctrl`. The first one is shown. */
  shortcuts?: string[];
  danger?: boolean;
  /** A number on the button, such as how many nodes are chosen. */
  count?(context: Context): number;
  /** For a button that switches something: if that is on now. */
  pressed?(context: Context): boolean;
  /** If the button is left out, such as on a phone. Without this it is always there. */
  hidden?(context: Context): boolean;
  enabled?(context: Context): boolean;
  /** What the button does. A button with a menu does not need this. */
  run?(context: Context): void;
  /** Open a list under the button to choose from, instead of doing something at once. */
  menu?(context: Context): Item[];
}

/** Actions that belong together. Between two groups is a line. */
export type Group<Context> = Action<Context>[];

/**
 * The label or icon of an action. That is a fixed value, or a function when it changes
 * along, such as for Enable and Disable.
 */
export const now = <Context, Value>(
  value: Value | ((context: Context) => Value),
  context: Context
): Value =>
  typeof value === "function"
    ? (value as (context: Context) => Value)(context)
    : value;
