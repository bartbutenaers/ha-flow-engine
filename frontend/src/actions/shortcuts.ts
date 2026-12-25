/** From a pressed key to an action, and how a shortcut is shown. */

import { text, type TextKey } from "../strings/index.ts";
import type { Action, Group } from "./action.ts";

/** Where keys are for typing, or for the shortcuts of Home Assistant itself. */
const TYPING =
  "input, textarea, select, [contenteditable], [role=dialog], flow-settings, flow-fields, flow-properties";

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

/** Return if a pressed key is meant for the page around `host`. */
export function isForPage(event: KeyboardEvent, host: EventTarget): boolean {
  if (event.defaultPrevented) return false;
  const path = event.composedPath();
  if (path.some((item) => item instanceof Element && item.matches(TYPING))) {
    return false;
  }
  // Somebody copies a piece of text.
  if (event.key.toLowerCase() === "c" && String(getSelection())) return false;
  // Without focus it goes to the body. Otherwise it can be for a dialog or the sidebar.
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
