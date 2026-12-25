/** Draw the connections. */

import { nothing, svg } from "lit";

import type { Link, Point } from "../layout/index.ts";
import type { Connection } from "../types.ts";

export interface Line extends Link {
  /** The shown run went this way. */
  taken: boolean;
}

/** The arrows at the end of the lines. */
export const arrows = svg`
  <defs>
    ${["", "-taken", "-failed"].map(
      (kind) => svg`
        <marker id="arrow${kind}" viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path class="arrow${kind}" d="M0 0 L10 5 L0 10 z"></path>
        </marker>`
    )}
  </defs>`;

export function line({ port, taken, path }: Line, chosen: boolean) {
  const failed = port === "on_error";
  const classes = [
    "link",
    taken && "taken",
    failed && "failed",
    chosen && "chosen",
  ];
  return svg`
    <path class=${classes.filter(Boolean).join(" ")} d=${path}
      marker-end="url(#arrow${failed ? "-failed" : taken ? "-taken" : ""})"></path>`;
}

/** A line is too thin to hit, so there is a wide one that nobody sees. */
export const grip = (
  { from, port, to, path }: Line,
  choose: (event: MouseEvent, link: Connection) => void
) => svg`
  <path class="grip" d=${path}
    @click=${(event: MouseEvent) => choose(event, { from, port, to })}></path>`;

/** The connection that somebody is making. */
export const loose = (from: Point | undefined, to: Point | undefined) =>
  from && to
    ? svg`<path class="link chosen" d="M ${from.x} ${from.y} L ${to.x} ${to.y}"></path>`
    : nothing;

/** The middle of a line, for the button that removes it. */
export function halfway(d: string): Point {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return path.getPointAtLength(path.getTotalLength() / 2);
}
