import { mdiGrid } from "@mdi/js";
import { html } from "lit";

import { GRID } from "../../layout/snap.ts";
import type { Overlay } from "./overlay.ts";

/** Closer together than this on the screen, the dots become a grey haze. */
const CLOSEST = 14;

/** How far the dots are from each other on the screen. */
export function spacing(zoom: number): number {
  let space = GRID * zoom;
  while (space < CLOSEST) space *= 2;
  return space;
}

/** Dots where the corner of a node goes when it snaps. */
export const grid: Overlay = {
  name: "grid",
  label: "grid",
  icon: mdiGrid,
  behind: true,
  wide: true,
  render: ({ drawing: { origin }, view: { x, y, zoom } }) => {
    const space = spacing(zoom);
    // Counted from the saved places, because the drawing itself shifts when it grows.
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
