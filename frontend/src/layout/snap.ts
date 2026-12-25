/** The grid that nodes can snap to. The one that people see is the same. */

/** Half of it still leaves room for a wire next to a node. */
export const GRID = 20;

export const snap = (at: number, step = GRID): number =>
  Math.round(at / step) * step;
