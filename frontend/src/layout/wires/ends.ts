/** Where wires leave a node, and where they arrive. */

import type { NodeSize, Spot } from "../axes.ts";
import type { Edge } from "../edges.ts";
import { SIDE } from "../sides.ts";

/**
 * Pixels between two wires that arrive at the same node. Any closer, and people cannot
 * tell them apart or click on one.
 */
const APART = 14;
/** Pixels to stay away from the corners of a node, because those are round. */
const INSET = 12;

/** The dot where a wire starts. Errors leave at the side of the node. */
export const exitOf = (
  port: Edge["port"],
  [main, cross]: Spot,
  size: NodeSize
): Spot => [
  port === "on_error" ? main : main + size.main / 2,
  cross + SIDE[port] * size.cross,
];

/** Return for every connection where it arrives, as a place across the flow. */
export function arrivals(
  edges: Edge[],
  middle: Map<string, Spot>,
  size: NodeSize
): Map<Edge, number> {
  const result = new Map<Edge, number>();
  const incoming = new Map<string, Edge[]>();
  for (const edge of edges) {
    incoming.set(edge.to, [...(incoming.get(edge.to) ?? []), edge]);
  }
  for (const [id, all] of incoming) {
    const [main, cross] = middle.get(id)!;
    const reach = size.cross / 2 - INSET;
    const exits = all.map((edge) => {
      const exit = exitOf(edge.port, middle.get(edge.from)!, size);
      const forward = exit[0] < main - size.main / 2;
      const straight =
        forward &&
        edge.port !== "on_error" &&
        Math.abs(exit[1] - cross) <= reach;
      // A wire that comes back gets the lowest place, below the ones that go forward.
      return { edge, straight, at: forward ? exit[1] - cross : Infinity };
    });
    exits.sort((a, b) => a.at - b.at);
    const places = spread(exits, reach);
    exits.forEach(({ edge }, index) => {
      result.set(edge, cross + places[index]!);
    });
  }
  return result;
}

/**
 * Wires that can go straight keep their place. The others are put around them, so that
 * none arrive at the same spot.
 */
function spread(
  exits: { straight: boolean; at: number }[],
  reach: number
): number[] {
  const count = exits.length;
  const anchor = exits.findIndex(({ straight }) => straight);
  if (anchor < 0) {
    return even(count, reach);
  }
  const places = exits.map(() => 0);
  places[anchor] = exits[anchor]!.at;
  for (let index = anchor + 1; index < count; index++) {
    const free = places[index - 1]! + APART;
    const { straight, at } = exits[index]!;
    places[index] = straight ? Math.max(free, at) : free;
  }
  for (let index = anchor - 1; index >= 0; index--) {
    places[index] = places[index + 1]! - APART;
  }
  const fits = places[0]! >= -reach && places[count - 1]! <= reach;
  return fits ? places : even(count, reach);
}

function even(count: number, reach: number): number[] {
  const step = count > 1 ? Math.min(APART, (2 * reach) / (count - 1)) : 0;
  return Array.from(
    { length: count },
    (_, index) => (index - (count - 1) / 2) * step
  );
}
