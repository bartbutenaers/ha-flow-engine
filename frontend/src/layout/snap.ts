/**
 * The grid that nodes snap to. The dots in `canvas/overlays/grid.ts` show the same one.
 */

/**
 * Pixels between two places on the grid. Large enough to line up nodes easily, and
 * small enough to leave room for one wire.
 */
export const GRID = 20;

export const snap = (at: number, step = GRID): number =>
  Math.round(at / step) * step;
