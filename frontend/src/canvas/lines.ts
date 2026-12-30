/** Draw the connections. */

import { nothing, svg } from "lit";

import type { Exit, Link, Point } from "../layout/index.ts";
import type { Connection } from "../types.ts";

export interface Line extends Link {
  /** The run that is shown followed this connection, so it gets a color. */
  taken: boolean;
}

/** The arrows at the end of the lines. While editing there is a dot instead. */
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

export function line(
  { port, taken, path }: Line,
  chosen: boolean,
  arrow: boolean
) {
  const failed = port === "on_error";
  const classes = [
    "link",
    taken && "taken",
    failed && "failed",
    chosen && "chosen",
  ];
  return svg`
    <path class=${classes.filter(Boolean).join(" ")} d=${path}
      marker-end=${arrow ? `url(#arrow${failed ? "-failed" : taken ? "-taken" : ""})` : "none"}></path>`;
}

/** A line is too thin to click on. So there is a wide one on top that nobody sees. */
export const grip = (
  { from, port, to, path }: Line,
  choose: (event: MouseEvent, link: Connection) => void
) => svg`
  <path class="grip" d=${path}
    @click=${(event: MouseEvent) => choose(event, { from, port, to })}></path>`;

/**
 * The wire that somebody is pulling from a dot, up to the pointer. With right angles,
 * as the finished ones.
 */
export function loose(
  exit: Exit | undefined,
  to: Point | undefined,
  narrow: boolean
) {
  if (!exit || !to) return nothing;
  const { x, y } = exit.at;
  const down = narrow !== (exit.port === "on_error");
  const path = down
    ? `V ${(y + to.y) / 2} H ${to.x} V ${to.y}`
    : `H ${(x + to.x) / 2} V ${to.y} H ${to.x}`;
  return svg`<path class="link chosen" d="M ${x} ${y} ${path}"></path>`;
}

/** The middle of a line, for the button that removes it. */
export function halfway(d: string): Point {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return path.getPointAtLength(path.getTotalLength() / 2);
}
