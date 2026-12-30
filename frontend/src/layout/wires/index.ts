/**
 * Find a way for every connection, only straight and with right angles.
 *
 * Wires go through the lanes between the nodes, and never over a node when there is
 * another way. Each one knows where the others are, so they do not lie on each other.
 */

import type { NodeSize, Spot } from "../axes.ts";
import type { Edge } from "../edges.ts";
import { exitOf, inputOf } from "./ends.ts";
import { type Area, Grid, STUB } from "./grid.ts";
import { ACROSS, ALONG, search, type Way } from "./search.ts";

/** How often all wires look for a better way, after each of them has one. */
const ROUNDS = 2;
/**
 * With more connections than this they do not look again. It would take too long while
 * somebody moves a node.
 */
const MANY = 80;

export interface Wire {
  edge: Edge;
  /** The start, every corner, and the end. */
  corners: Spot[];
  /** Wires from the same dot have the same number, and may share a part. */
  by: number;
  /** The same for wires to the same node, because they come together at its input. */
  to: number;
}

export function wires(
  edges: Edge[],
  middle: Map<string, Spot>,
  size: NodeSize,
  labels: Area[]
): Wire[] {
  // Every dot gets a number, also the one where wires arrive.
  const dots = new Map<string, number>();
  const numberOf = (dot: string) => {
    if (!dots.has(dot)) dots.set(dot, dots.size + 1);
    return dots.get(dot)!;
  };
  const all = edges.map((edge) => {
    const start = exitOf(edge.port, middle.get(edge.from)!, size);
    const end = inputOf(middle.get(edge.to)!, size);
    const down = edge.port === "on_error";
    return {
      edge,
      start,
      end,
      // The first and last bit are always straight, for the dot and the arrow.
      out: (down
        ? [start[0], start[1] + STUB]
        : [start[0] + STUB, start[1]]) as Spot,
      into: [end[0] - STUB, end[1]] as Spot,
      direction: down ? ACROSS : ALONG,
      by: numberOf(`${edge.from} ${edge.port}`),
      to: numberOf(edge.to),
      // Short ones first, because long ones can more easily go around.
      order:
        Math.abs(end[0] - start[0]) +
        Math.abs(end[1] - start[1]) * 2 +
        (edge.back || end[0] < start[0] ? 1e6 : 0),
    };
  });
  const grid = new Grid(
    [...middle.values()],
    size,
    labels,
    all.flatMap(({ out, into }) => [out, into])
  );
  const ways = new Map<Edge, Way>();
  const find = ({ out, into, direction, by, to }: (typeof all)[number]) =>
    search(grid, grid.index(out), direction, grid.index(into), { by, to });
  for (const item of [...all].sort((a, b) => a.order - b.order)) {
    const way = find(item);
    ways.set(item.edge, way);
    grid.take(way.points, item);
  }
  // The first wires chose a way when the others were not there yet. Now that they all
  // are, there can be a better one.
  for (let round = 0; round < ROUNDS && all.length <= MANY; round++) {
    for (const item of all) {
      grid.clear();
      for (const other of all) {
        if (other !== item) grid.take(ways.get(other.edge)!.points, other);
      }
      ways.set(item.edge, find(item));
    }
  }
  return all.map(({ edge, start, end, by, to }) => {
    const way = ways.get(edge)!.points.map((index) => grid.spot(index));
    return { edge, by, to, corners: cornersOf([start, ...way, end]) };
  });
}

/** Keep only the start, the end, and the points where the wire turns. */
const cornersOf = (points: Spot[]): Spot[] =>
  points.filter((point, index) => {
    const [before, after] = [points[index - 1], points[index + 1]];
    if (!before || !after) return true;
    return !(
      (same(before[0], point[0]) && same(point[0], after[0])) ||
      (same(before[1], point[1]) && same(point[1], after[1]))
    );
  });

const same = (a: number, b: number) => Math.abs(a - b) < 0.01;
