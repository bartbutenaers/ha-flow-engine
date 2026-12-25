/** Where connections leave a node. */

import type { Port } from "../types.ts";

/** Where a connection leaves the node, as part of its size from the middle. */
export const SIDE: Record<Port, number> = {
  next: 0,
  then: -0.25,
  else: 0.25,
  on_error: 0.5,
};
/** How far the line for errors goes down before it turns. */
export const DROP = 14;
