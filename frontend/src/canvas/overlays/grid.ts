import { mdiGrid } from "@mdi/js";
import { html } from "lit";

import { GRID } from "../../layout/snap.ts";
import type { Overlay } from "./overlay.ts";

/**
 * The least number of pixels between two dots on the screen. Closer together they
 * become a grey haze.
 */
const CLOSEST = 14;

/**
 * How many pixels there are between two dots. Zoomed out, dots are left out, but those
 * that stay are still places to snap to.
 */
export function spacing(zoom: number): number {
  let space = GRID * zoom;
  while (space < CLOSEST) space *= 2;
  return space;
}

/** Dots at the places where the left top corner of a node can snap to. */
export const grid: Overlay = {
  name: "grid",
  label: "grid",
  icon: mdiGrid,
  behind: true,
  wide: true,
  render: ({ drawing: { origin }, view: { x, y, zoom } }) => {
    const space = spacing(zoom);
    // The drawing is shifted by `origin`, but nodes snap by their saved place. So shift
    // the dots along.
    const start = (at: number, shift: number) => at + shift * zoom - space / 2;
    return html`
      <div
        class="grid"
        style="background-size:${space}px ${space}px;
        background-position:${start(x, origin.x)}px ${start(y, origin.y)}px"
      ></div>
    `;
  },
};
