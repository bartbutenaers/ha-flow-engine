/**
 * Finds the cheapest way for one wire over the lanes.
 *
 * This is the A* method: always go on from the point that looks best so far, counting
 * what it cost to get there and an estimate of what is still to come.
 */

import { Grid, type Owner } from "./grid.ts";

const COST = {
  /** For every corner, because a line with few corners is easier to follow. */
  corner: 60,
  /** For every wire that it crosses. */
  crossing: 90,
  /** Where another wire has a corner, it would look as if they are connected. */
  touch: 400,
};

/**
 * How much the estimate counts. Above 1 it goes more directly to the end. That is much
 * faster, and hardly ever gives a worse way.
 */
const HURRY = 1.2;

/** Directions: along the flow, across it, and both of them back. */
export const ALONG = 0;
export const ACROSS = 1;

export interface Way {
  points: number[];
  cost: number;
}

/** Returns the points on the way. It ends in the direction of the flow. */
export function search(
  grid: Grid,
  start: number,
  direction: number,
  end: number,
  owner: Owner
): Way {
  const { width, mains, crosses, along, across, alongBy, acrossBy } = grid;
  const { best, from } = grid;
  const steps = [1, width, -1, -width];
  // The points that were used, to clean up the working memory at the end. That is
  // faster than making all of it empty.
  const seen = [start * 4 + direction];
  const [endColumn, endRow] = [end % width, Math.floor(end / width)];
  const left = (point: number) =>
    Math.abs(mains[point % width]! - mains[endColumn]!) +
    Math.abs(crosses[Math.floor(point / width)]! - crosses[endRow]!);
  const heap = new Heap();
  const first = start * 4 + direction;
  best[first] = 0;
  from[first] = -1;
  heap.push(first, 0);

  /** What it costs to go through a point, because of wires that are there. */
  const pass = (point: number, was: number, next: number): number => {
    const alongHere =
      Number(point % width > 0 && alongBy.strange(point - 1, owner)) +
      Number(alongBy.strange(point, owner));
    const acrossHere =
      Number(point >= width && acrossBy.strange(point - width, owner)) +
      Number(acrossBy.strange(point, owner));
    if (!alongHere && !acrossHere) return 0;
    if (was !== next) return COST.touch;
    const other = next % 2 === ALONG ? acrossHere : alongHere;
    return other === 2 ? COST.crossing : other ? COST.touch : 0;
  };

  const visit = (state: number, cost: number, before: number, rest: number) => {
    if (cost >= best[state]! - 0.001) return;
    if (best[state] === Infinity) seen.push(state);
    best[state] = cost;
    from[state] = before;
    heap.push(state, cost + rest * HURRY);
  };

  let way: Way = { points: [start, end], cost: Infinity };
  for (let state = heap.pop(); state !== undefined; state = heap.pop()) {
    const point = Math.floor(state / 4);
    const was = state % 4;
    if (point === end && was === ALONG) {
      way = { points: wayTo(state, from), cost: best[state]! };
      break;
    }
    const so = best[state]!;
    for (let next = 0; next < 4; next++) {
      // Do not turn around on the spot.
      if ((next + 2) % 4 === was) continue;
      const column = point % width;
      if (next === 0 && column === width - 1) continue;
      if (next === 2 && !column) continue;
      const to = point + steps[next]!;
      if (to < 0 || to >= along.length) continue;
      const step = Math.min(point, to);
      const isAlong = next % 2 === ALONG;
      const cost =
        so +
        (isAlong ? along : across)[step]! +
        Grid.shared(isAlong ? alongBy : acrossBy, step, owner) +
        (was === next ? 0 : COST.corner) +
        pass(point, was, next);
      visit(to * 4 + next, cost, state, left(to));
    }
    // At the end, but going across the flow. The last bit has to go along it, so turn
    // here.
    if (point === end && was % 2 === ACROSS) {
      visit(
        end * 4 + ALONG,
        so + COST.corner + pass(end, was, ALONG),
        state,
        0
      );
    }
  }
  for (const state of seen) best[state] = Infinity;
  return way;
}

function wayTo(state: number, from: Int32Array): number[] {
  const way: number[] = [];
  for (let at = state; at >= 0; at = from[at]!) {
    const point = Math.floor(at / 4);
    if (way.at(-1) !== point) way.push(point);
  }
  return way.reverse();
}

/** A list that gives the cheapest item first, without sorting everything every time. */
class Heap {
  private _states: number[] = [];
  private _costs: number[] = [];

  push(state: number, cost: number): void {
    const [states, costs] = [this._states, this._costs];
    let at = states.length;
    while (at) {
      const parent = Math.floor((at - 1) / 2);
      if (costs[parent]! <= cost) break;
      states[at] = states[parent]!;
      costs[at] = costs[parent]!;
      at = parent;
    }
    states[at] = state;
    costs[at] = cost;
  }

  pop(): number | undefined {
    const [states, costs] = [this._states, this._costs];
    const top = states[0];
    const state = states.pop();
    const cost = costs.pop();
    if (state === undefined || cost === undefined || !states.length) return top;
    let at = 0;
    for (;;) {
      let child = at * 2 + 1;
      if (child >= states.length) break;
      if (child + 1 < states.length && costs[child + 1]! < costs[child]!) {
        child++;
      }
      if (costs[child]! >= cost) break;
      states[at] = states[child]!;
      costs[at] = costs[child]!;
      at = child;
    }
    states[at] = state;
    costs[at] = cost;
    return top;
  }
}
