/**
 * Where on a node each connection starts, so that yes and no have a dot of their own.
 */

import type { Port } from "../types.ts";

/**
 * How far from the middle of the node, as part of its size. So -0.25 is halfway between
 * the middle and the edge, and 0.5 is the edge itself.
 */
export const SIDE: Record<Port, number> = {
  next: 0,
  then: -0.25,
  else: 0.25,
  on_error: 0.5,
};
