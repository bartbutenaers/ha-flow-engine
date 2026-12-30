/**
 * The list that opens under a button of a toolbar, such as the types of nodes under +.
 *
 * It is a popover of the browser. So it lies on top of everything, and closes by itself
 * with Escape or a click next to it.
 */

import { html } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import { icon } from "../ui/icons.ts";

export interface Item {
  label: string;
  icon: string;
  color?: string;
  run(): void;
}

/** Pixels between the button and the list, and between the list and the screen. */
const GAP = 4;
/** Pixels that a list can be wide. Its real width is only known when it is open. */
const WIDEST = 280;

/** Put the list under its button, but never past the side of the screen. */
function place(event: ToggleEvent): void {
  if (event.newState !== "open") return;
  const list = event.currentTarget as HTMLElement;
  const button = list.previousElementSibling!.getBoundingClientRect();
  const last = window.innerWidth - WIDEST - GAP;
  list.style.left = `${Math.max(GAP, Math.min(button.left, last))}px`;
  list.style.top = `${button.bottom + GAP}px`;
}

/** The arrow keys go through the list, as in every menu. */
function key(event: KeyboardEvent): void {
  // Otherwise the shortcuts of the page get them too.
  event.stopPropagation();
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const list = event.currentTarget as HTMLElement;
  const items = [...list.querySelectorAll("button")];
  const now = items.indexOf(event.target as HTMLButtonElement);
  items.at((now + step) % items.length)?.focus();
}

/** Goes right behind its button, which has `popovertarget` with the same id. */
export const menu = (id: string, label: string, items: Item[]) => html`
  <div
    id=${id}
    class="menu card"
    popover
    role="menu"
    aria-label=${label}
    style="max-width: ${WIDEST}px"
    @beforetoggle=${place}
    @keydown=${key}
  >
    ${items.map((item, index) => {
      const choose = (event: Event) => {
        (event.currentTarget as HTMLElement).parentElement!.hidePopover();
        item.run();
      };
      return html`
        <button role="menuitem" ?autofocus=${!index} @click=${choose}>
          <span style=${styleMap({ color: item.color })}
            >${icon(item.icon)}</span
          >
          ${item.label}
        </button>
      `;
    })}
  </div>
`;
