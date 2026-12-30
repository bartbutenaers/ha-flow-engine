/** The dots where connections start and arrive, and the button that removes one. */

import { mdiClose } from "@mdi/js";
import { html } from "lit";
import { classMap } from "lit/directives/class-map.js";

import type { Exit, Input, Point } from "../layout/index.ts";
import { icon } from "../ui/icons.ts";

/** Handle a click here only. Otherwise the node or drawing below it also reacts. */
const only = (click: () => void) => (event: MouseEvent) => {
  event.stopPropagation();
  click();
};

export const dot = (
  { from, port, at }: Exit,
  label: string,
  active: boolean,
  click: () => void
) => html`
  <button
    class=${classMap({ dot: true, failed: port === "on_error", active })}
    data-from=${from}
    data-port=${port}
    style="left:${at.x}px;top:${at.y}px"
    title=${label}
    aria-label=${label}
    @click=${only(click)}
  ></button>
`;

/** A dot for who only looks. There is nothing to click. */
export const stillDot = ({ x, y }: Point, failed = false) => html`
  <span
    class=${classMap({ dot: true, still: true, failed })}
    style="left:${x}px;top:${y}px"
    aria-hidden="true"
  ></span>
`;

/**
 * The dot where connections arrive. It is a part of the node: a click or a wire that ends
 * here is for the node. So it is no button of its own, also not for the keyboard.
 */
export const inputDot = (
  { to, at }: Input,
  refused: boolean,
  click: (event: MouseEvent) => void
) => html`
  <span
    class=${classMap({ dot: true, input: true, refused })}
    data-id=${to}
    style="left:${at.x}px;top:${at.y}px"
    aria-hidden="true"
    @click=${click}
  ></span>
`;

export const removeButton = (
  { x, y }: Point,
  label: string,
  click: () => void
) => html`
  <button
    class="remove round card"
    style="left:${x}px;top:${y}px"
    title=${label}
    aria-label=${label}
    @click=${only(click)}
  >
    ${icon(mdiClose)}
  </button>
`;
