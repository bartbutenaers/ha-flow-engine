/**
 * The lanes that wires can go through, and what every part of them costs.
 *
 * There are lanes along all sides of all nodes. A way through a node or on top of
 * another wire costs a lot, and `search.ts` looks for the cheapest way. Nothing is
 * forbidden, because then there would be no way at all when somebody puts nodes against
 * each other.
 */

import type { NodeSize, Spot } from "../axes.ts";

/**
 * Pixels from a node to the first lane: along the flow, where the dot and the arrow
 * need room, and across it.
 */
export const STUB = 18;
const FIRST = 12;
/**
 * Pixels between two lanes. The arch of a wire that goes over another one has to fit.
 */
const LANE = 14;
const LANES = 3;
/** Wires that are closer than this look like one. */
const CLOSE = 8;

const COST = {
  /** Through a node. */
  node: 5000,
  /** Along the edge of a node. */
  edge: 400,
  label: 150,
  /**
   * For every pixel outside of the area with nodes. A little more than between them, so
   * that a wire back stays inside when there is a good way.
   */
  outside: 0.6,
  /** On top of another wire, or right next to it. */
  same: 800,
  /**
   * Together with a wire to the same node. They have to join at the input, but not much
   * earlier, or it is hard to see where each one comes from.
   */
  join: 40,
  close: 80,
};

/** Where a wire comes from and goes to, as numbers. See `Wire`. */
export interface Owner {
  by: number;
  to: number;
}

/**
 * Which wires use a step: the number of their dot, 0 for none and -1 for several. And the
 * same for where they go.
 */
export class Owners {
  private readonly _by: Int16Array;
  private readonly _to: Int16Array;

  constructor(count: number) {
    this._by = new Int16Array(count);
    this._to = new Int16Array(count);
  }

  clear(): void {
    this._by.fill(0);
    this._to.fill(0);
  }

  add(step: number, { by, to }: Owner): void {
    const note = (list: Int16Array, value: number) => {
      list[step] = !list[step] || list[step] === value ? value : -1;
    };
    note(this._by, by);
    note(this._to, to);
  }

  /** If there is a wire that has nothing to do with this one. */
  strange(step: number, { by, to }: Owner): boolean {
    return (
      this._by[step] !== 0 && this._by[step] !== by && this._to[step] !== to
    );
  }

  /** If there is a wire from another dot, that goes to the same node. */
  joined(step: number, { by, to }: Owner): boolean {
    return this._to[step] === to && this._by[step] !== by;
  }
}

/** A part of the drawing: from and to along the flow, and across it. */
export type Area = [number, number, number, number];

export class Grid {
  readonly mains: number[];
  readonly crosses: number[];
  readonly width: number;
  /** What one step costs from every point: along the flow, and across it. */
  readonly along: Float64Array;
  readonly across: Float64Array;
  readonly alongBy: Owners;
  readonly acrossBy: Owners;
  /**
   * Working memory for `search.ts`. Made once and used for all wires, because making it
   * takes longer than searching.
   */
  readonly best: Float64Array;
  readonly from: Int32Array;

  /** The costs when there are no wires yet, to begin again from. */
  private readonly _empty: { along: Float64Array; across: Float64Array };

  constructor(nodes: Spot[], size: NodeSize, labels: Area[], points: Spot[]) {
    const [halfMain, halfCross] = [size.main / 2, size.cross / 2];
    const mains = points.map(([main]) => main);
    const crosses = points.map(([, cross]) => cross);
    for (const [main, cross] of nodes) {
      for (let lane = 0; lane < LANES; lane++) {
        const away = halfMain + STUB + lane * LANE;
        mains.push(main - away, main + away);
        const beside = halfCross + FIRST + lane * LANE;
        crosses.push(cross - beside, cross + beside);
      }
    }
    this.mains = unique(mains);
    this.crosses = unique(crosses);
    this.width = this.mains.length;
    const count = this.width * this.crosses.length;
    this.along = new Float64Array(count);
    this.across = new Float64Array(count);
    this.alongBy = new Owners(count);
    this.acrossBy = new Owners(count);
    this.best = new Float64Array(count * 4).fill(Infinity);
    this.from = new Int32Array(count * 4);
    const tops = nodes.map(([, cross]) => cross);
    this._addLengths(Math.min(...tops), Math.max(...tops));
    for (const [main, cross] of nodes) {
      const near: Area = [
        main - halfMain - STUB + 2,
        main + halfMain + STUB - 2,
        cross - halfCross - FIRST + 2,
        cross + halfCross + FIRST - 2,
      ];
      this._charge(near, COST.edge, COST.edge);
      const inside: Area = [
        main - halfMain,
        main + halfMain,
        cross - halfCross,
        cross + halfCross,
      ];
      this._charge(inside, COST.node, COST.node);
    }
    for (const label of labels) this._charge(label, COST.label, COST.label);
    this._empty = { along: this.along.slice(), across: this.across.slice() };
  }

  index([main, cross]: Spot): number {
    return (
      below(this.crosses, cross - 0.01) * this.width +
      below(this.mains, main - 0.01)
    );
  }

  spot(index: number): Spot {
    const column = index % this.width;
    return [this.mains[column]!, this.crosses[(index - column) / this.width]!];
  }

  /** Forget all wires. */
  clear(): void {
    this.along.set(this._empty.along);
    this.across.set(this._empty.across);
    this.alongBy.clear();
    this.acrossBy.clear();
  }

  /** Note where a wire goes. That way gets expensive, so the next ones stay away. */
  take(way: number[], owner: Owner): void {
    for (let step = 1; step < way.length; step++) {
      const from = Math.min(way[step - 1]!, way[step]!);
      const isAlong = Math.abs(way[step]! - way[step - 1]!) === 1;
      const owners = isAlong ? this.alongBy : this.acrossBy;
      const costs = isAlong ? this.along : this.across;
      owners.add(from, owner);
      // Lanes right next to this one cost more too. Two wires that close look like one.
      const lanes = isAlong ? this.crosses : this.mains;
      const jump = isAlong ? this.width : 1;
      const lane = isAlong ? Math.floor(from / this.width) : from % this.width;
      for (const side of [-1, 1]) {
        for (
          let other = lane + side;
          Math.abs((lanes[other] ?? Infinity) - lanes[lane]!) < CLOSE;
          other += side
        ) {
          costs[from + (other - lane) * jump]! += COST.close;
        }
      }
    }
  }

  /**
   * The extra cost to be on top of another wire. Nothing for wires from the same dot.
   */
  static shared(owners: Owners, step: number, owner: Owner): number {
    if (owners.strange(step, owner)) return COST.same;
    return owners.joined(step, owner) ? COST.join : 0;
  }

  private _addLengths(first: number, last: number): void {
    const { mains, crosses, width } = this;
    for (let row = 0; row < crosses.length; row++) {
      const isOutside = crosses[row]! < first || crosses[row]! > last;
      const factor = isOutside ? 1 + COST.outside : 1;
      for (let column = 0; column < width; column++) {
        const index = row * width + column;
        this.along[index] =
          ((mains[column + 1] ?? Infinity) - mains[column]!) * factor;
        this.across[index] = (crosses[row + 1] ?? Infinity) - crosses[row]!;
      }
    }
  }

  /** Make every step that touches an area more expensive. */
  private _charge(
    [left, right, top, bottom]: Area,
    along: number,
    across: number
  ): void {
    const { mains, crosses, width } = this;
    const [column, lastColumn] = [below(mains, left), below(mains, right)];
    const [row, lastRow] = [below(crosses, top), below(crosses, bottom)];
    // Begin one step earlier: that one starts before the area, but ends in it.
    for (let y = row; y < lastRow; y++) {
      for (let x = Math.max(0, column - 1); x < lastColumn; x++) {
        this.along[y * width + x]! += along;
      }
    }
    for (let y = Math.max(0, row - 1); y < lastRow; y++) {
      for (let x = column; x < lastColumn; x++) {
        this.across[y * width + x]! += across;
      }
    }
  }
}

/** Sorted, and without lanes that are on the same place. */
function unique(values: number[]): number[] {
  values.sort((a, b) => a - b);
  return values.filter(
    (value, index) => !index || value - values[index - 1]! > 0.01
  );
}

/**
 * Return how many values are smaller, in a sorted list. So also the place of the first
 * one that is not.
 */
function below(values: number[], limit: number): number {
  let [low, high] = [0, values.length];
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (values[middle]! < limit) low = middle + 1;
    else high = middle;
  }
  return low;
}
