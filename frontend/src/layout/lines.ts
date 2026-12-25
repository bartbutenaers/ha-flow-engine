/** The lines between the nodes. */

import type { Edge } from "./edges.ts";
import { DROP, SIDE } from "./sides.ts";

/** `[main, cross]` */
export type Spot = [number, number];
/** Turns a spot into a place on the screen, for in a path. */
export type ToText = (spot: Spot) => string;

/** Room between lines that go back. */
export const GAP_LANE = 18;

/** The size of a node along both axes. */
export interface NodeSize {
  main: number;
  cross: number;
}

/** Errors leave in the middle of the bottom, everything else at the end. */
function exitOf(
  edge: Edge,
  [main, cross]: Spot,
  size: NodeSize
): { corners: Spot[]; start: Spot } {
  if (edge.port !== "on_error") {
    return {
      corners: [],
      start: [main + size.main / 2, cross + SIDE[edge.port] * size.cross],
    };
  }
  const bottom = cross + size.cross / 2;
  return {
    corners: [
      [main, bottom],
      [main, bottom + DROP],
    ],
    start: [main + size.main / 2 + 8, bottom + DROP],
  };
}

/** Where a line starts and ends, and if it has to go back for that. */
export function route(edge: Edge, middle: Map<string, Spot>, size: NodeSize) {
  const from = middle.get(edge.from)!;
  const to = middle.get(edge.to)!;
  const { corners, start } = exitOf(edge, from, size);
  const end: Spot = [to[0] - size.main / 2, to[1]];
  // Saved places can also put the next node on the wrong side.
  return {
    from,
    to,
    corners,
    start,
    end,
    back: edge.back || end[0] < start[0] + 10,
  };
}

export type Route = ReturnType<typeof route>;

/** A line to an earlier node, that goes around over a lane. */
export function lineBack(
  { corners, start, end }: Route,
  lane: number,
  text: ToText
): string {
  return rounded(
    [
      ...corners,
      start,
      [start[0] + 24, start[1]],
      [start[0] + 24, lane],
      [end[0] - 24, lane],
      [end[0] - 24, end[1]],
      end,
    ],
    text
  );
}

/** A line to a later node, through the lanes on the layers in between. */
export function lineForward(
  { corners, start, end }: Route,
  lanes: Spot[],
  main: number,
  text: ToText
): string {
  const stops: Spot[] = [start];
  for (const [at, cross] of lanes) {
    stops.push([at - main / 2, cross], [at + main / 2, cross]);
  }
  stops.push(end);
  let path = corners.length
    ? rounded([...corners, start], text)
    : `M ${text(start)}`;
  for (let index = 1; index < stops.length; index++) {
    const from = stops[index - 1]!;
    const to = stops[index]!;
    if (from[1] === to[1]) {
      path += ` L ${text(to)}`;
    } else {
      const half = (from[0] + to[0]) / 2;
      path += ` C ${text([half, from[1]])} ${text([half, to[1]])} ${text(to)}`;
    }
  }
  return path;
}

/** Straight lines with round corners. */
function rounded(corners: Spot[], text: ToText): string {
  let path = `M ${text(corners[0]!)}`;
  for (let index = 1; index < corners.length - 1; index++) {
    const [previous, corner, next] = [
      corners[index - 1]!,
      corners[index]!,
      corners[index + 1]!,
    ];
    const toward = (other: Spot): Spot => {
      const length =
        Math.hypot(other[0] - corner[0], other[1] - corner[1]) || 1;
      const part = Math.min(10, length / 2) / length;
      return [
        corner[0] + (other[0] - corner[0]) * part,
        corner[1] + (other[1] - corner[1]) * part,
      ];
    };
    path += ` L ${text(toward(previous))} Q ${text(corner)} ${text(toward(next))}`;
  }
  return `${path} L ${text(corners[corners.length - 1]!)}`;
}
