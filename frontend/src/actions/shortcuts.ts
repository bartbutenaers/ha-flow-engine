/** From a pressed key to an action, and how a shortcut is shown. */

import { text, type TextKey } from "../strings/index.ts";
import type { Action, Group } from "./action.ts";

/**
 * Places where a key means something else: typing, or an editor or dialog of Home
 * Assistant. Our shortcuts do nothing there.
 */
const TYPING =
  "input, textarea, select, [contenteditable], [role=dialog], dialog, flow-settings, flow-fields, flow-properties, flow-value";

type Keys = Pick<
  KeyboardEvent,
  "key" | "ctrlKey" | "metaKey" | "shiftKey" | "altKey"
>;

export function shortcutOf(event: Keys, mac: boolean): string {
  const parts = [
    (mac ? event.metaKey : event.ctrlKey) && "ctrl",
    event.shiftKey && "shift",
    event.altKey && "alt",
    event.key.toLowerCase(),
  ];
  return parts.filter(Boolean).join("+");
}

export function findAction<Context>(
  groups: Group<Context>[],
  context: Context,
  shortcut: string
): Action<Context> | undefined {
  return groups
    .flat()
    .find(
      (action) =>
        action.shortcuts?.includes(shortcut) &&
        !action.hidden?.(context) &&
        (action.enabled?.(context) ?? true)
    );
}

/**
 * Return if a pressed key is for our shortcuts. `host` is the page that they belong to.
 */
export function isForPage(event: KeyboardEvent, host: EventTarget): boolean {
  if (event.defaultPrevented) return false;
  const path = event.composedPath();
  if (path.some((item) => item instanceof Element && item.matches(TYPING))) {
    return false;
  }
  // Somebody selected text and wants to copy that, not a node.
  if (event.key.toLowerCase() === "c" && String(getSelection())) return false;
  // When nothing has the focus, the key goes to the body. When something else has it,
  // such as the sidebar or a dialog, the key is not for us.
  return path[0] === document.body || path.includes(host);
}

const NAMES: Record<string, TextKey> = {
  ctrl: "key_ctrl",
  shift: "key_shift",
  alt: "key_alt",
  enter: "key_enter",
  delete: "key_delete",
};
const ARROWS: Record<string, string> = {
  arrowleft: "←",
  arrowright: "→",
  arrowup: "↑",
  arrowdown: "↓",
};

export function shortcutText(
  shortcut: string,
  language: string,
  mac: boolean
): string {
  const show = (part: string) => {
    if (part === "ctrl" && mac) return "⌘";
    if (ARROWS[part]) return ARROWS[part];
    return NAMES[part] ? text(language, NAMES[part]) : part.toUpperCase();
  };
  return shortcut.split("+").map(show).join("+");
}
