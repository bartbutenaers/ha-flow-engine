/** The dot where a connection starts, and the button that removes one. */

import { mdiClose } from "@mdi/js";
import { html } from "lit";
import { classMap } from "lit/directives/class-map.js";

import type { Exit, Point } from "../layout/index.ts";
import { icon } from "../ui/icons.ts";

/** Not also a click on what is below it. */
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
