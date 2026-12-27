/**
 * The two directions that the layout uses instead of x and y.
 *
 * A flow goes from left to right, but on a phone from top to bottom. To write
 * everything only once, `main` is the direction of the flow, and `cross` the direction
 * across it.
 */

/** A place: how far along the flow, and how far across it. */
export type Spot = [number, number];

/** The size of a node along both axes. */
export interface NodeSize {
  main: number;
  cross: number;
}
