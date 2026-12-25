/** The two directions in which everything is worked out. */

/** `[main, cross]`: along the flow, and across it. */
export type Spot = [number, number];

/** The size of a node along both axes. */
export interface NodeSize {
  main: number;
  cross: number;
}
