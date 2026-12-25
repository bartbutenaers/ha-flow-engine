/**
 * Where wires can go: lanes along the sides of all nodes, and what each part costs.
 *
 * Nothing is forbidden, only expensive. So there always is a way, also when somebody puts
 * nodes against each other.
 */

import type { NodeSize, Spot } from "../axes.ts";

/** From a node to the first lane, in the direction of the flow and across it. */
export const STUB = 18;
const FIRST = 12;
/** Between lanes. A small arch over another wire has to fit in between. */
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
  /** For every bit of length around the outside, instead of between the nodes. */
  outside: 0.6,
  /** On top of another wire, or right next to it. */
  same: 800,
  close: 80,
};

/** A part of the drawing: from and to along the flow, and across it. */
export type Area = [number, number, number, number];

export class Grid {
  readonly mains: number[];
  readonly crosses: number[];
  readonly width: number;
  /** Cost of the step to the next main, and to the next cross, from every point. */
  readonly along: Float64Array;
  readonly across: Float64Array;
  /** Which wire is on that step: its number, 0 for none and -1 for several. */
  readonly alongBy: Int16Array;
  readonly acrossBy: Int16Array;
  /** For `search`. Once for all wires, because making them takes longer than using them. */
  readonly best: Float64Array;
  readonly from: Int32Array;

  /** What everything costs without wires. */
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
    this.alongBy = new Int16Array(count);
    this.acrossBy = new Int16Array(count);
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
    this.alongBy.fill(0);
    this.acrossBy.fill(0);
  }

  /** Remember a wire, so the next ones stay away from it. */
  take(way: number[], by: number): void {
    for (let step = 1; step < way.length; step++) {
      const from = Math.min(way[step - 1]!, way[step]!);
      const isAlong = Math.abs(way[step]! - way[step - 1]!) === 1;
      const owners = isAlong ? this.alongBy : this.acrossBy;
      const costs = isAlong ? this.along : this.across;
      const old = owners[from]!;
      owners[from] = old === 0 || old === by ? by : -1;
      // The lanes on both sides that are too close to look apart.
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

  /** What it costs extra to be where another wire is. */
  static shared(owner: number, by: number): number {
    return owner === 0 || owner === by ? 0 : COST.same;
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
    // A step also touches it when it only starts before it.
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

/** How many values are smaller. */
function below(values: number[], limit: number): number {
  let [low, high] = [0, values.length];
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (values[middle]! < limit) low = middle + 1;
    else high = middle;
  }
  return low;
}
