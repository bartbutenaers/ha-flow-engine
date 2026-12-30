/** Where wires leave a node, and where they arrive. */

import type { NodeSize, Spot } from "../axes.ts";
import type { Edge } from "../edges.ts";
import { SIDE } from "../sides.ts";

/** The dot where a wire starts. Errors leave at the side of the node. */
export const exitOf = (
  port: Edge["port"],
  [main, cross]: Spot,
  size: NodeSize
): Spot => [
  port === "on_error" ? main : main + size.main / 2,
  cross + SIDE[port] * size.cross,
];

/** The dot where all wires to a node arrive: in the middle of the side it begins with. */
export const inputOf = ([main, cross]: Spot, size: NodeSize): Spot => [
  main - size.main / 2,
  cross,
];
