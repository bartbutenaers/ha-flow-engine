/**
 * Puts nodes that just follow each other on one row, such as a wait and the only action
 * after it.
 *
 * `arrange.ts` gives every node the average place of its neighbors. That is good for the
 * whole, but it leaves such nodes a bit higher or lower than each other. So here they
 * become one row, that can only move as a whole.
 */

import type { Item, Neighbor } from "./arrange.ts";

/** How often all rows look for a better place. More hardly changes anything. */
const ROUNDS = 24;

const mean = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/** Items that have the same place across the flow. */
class Row {
  items: Item[];
  /** The rows right below this one on some layer, and how far away they have to be. */
  below = new Map<Row, number>();
  above = new Map<Row, number>();
  cross = 0;

  constructor(items: Item[]) {
    this.items = items;
  }

  /** Note that another row is below this one. */
  over(other: Row, room: number): void {
    const most = Math.max(this.below.get(other) ?? 0, room);
    this.below.set(other, most);
    other.above.set(this, most);
  }

  /** If the other one is somewhere below this one, with perhaps more rows in between. */
  isOver(other: Row): boolean {
    const seen = new Set<Row>([this]);
    // The set grows while we go through it.
    for (const row of seen) {
      if (row === other) return true;
      for (const next of row.below.keys()) seen.add(next);
    }
    return false;
  }

  /** Take over everything of another row. */
  join(other: Row): void {
    this.items.push(...other.items);
    for (const [row, room] of other.below) {
      row.above.delete(other);
      this.over(row, room);
    }
    for (const [row, room] of other.above) {
      row.below.delete(other);
      row.over(this, room);
    }
  }
}

/** Return the rows from top to bottom. */
function sorted(rows: Row[]): Row[] {
  const waiting = new Map(rows.map((row) => [row, row.above.size]));
  const result = rows.filter((row) => !row.above.size);
  // The list grows while we go through it.
  for (const row of result) {
    for (const next of row.below.keys()) {
      const left = waiting.get(next)! - 1;
      waiting.set(next, left);
      if (!left) result.push(next);
    }
  }
  return result;
}

/**
 * `pairs` are the items that want to be on one row, the most important first. The order
 * of the items in every layer stays as it is.
 */
export function straighten(
  layers: Item[][],
  pairs: [Item, Item][],
  neighbors: Neighbor[],
  gap: number
): void {
  const rowOf = new Map(
    layers.flat().map((item) => [item, new Row([item])] as const)
  );
  for (const layer of layers) {
    for (let index = 1; index < layer.length; index++) {
      const [upper, lower] = [layer[index - 1]!, layer[index]!];
      const room = (upper.size + lower.size) / 2 + gap;
      rowOf.get(upper)!.over(rowOf.get(lower)!, room);
    }
  }
  for (const [first, second] of pairs) {
    const [a, b] = [rowOf.get(first)!, rowOf.get(second)!];
    // Two wires that cross cannot both be straight. Then one row would have to be above
    // the other one, and also below it.
    if (a === b || a.isOver(b) || b.isOver(a)) continue;
    a.join(b);
    for (const item of b.items) rowOf.set(item, a);
  }
  const rows = sorted([...new Set(rowOf.values())]);

  // Begin where nothing overlaps, and only make moves that keep it like that.
  for (const row of rows) {
    row.cross = Math.max(
      mean(row.items.map((item) => item.cross)),
      ...[...row.above].map(([other, room]) => other.cross + room)
    );
  }
  const wishes = new Map<Row, { row: Row; by: number }[]>();
  for (const { from, to, shift } of neighbors) {
    const [a, b] = [rowOf.get(from)!, rowOf.get(to)!];
    if (a === b) continue;
    wishes.set(a, [...(wishes.get(a) ?? []), { row: b, by: -shift }]);
    wishes.set(b, [...(wishes.get(b) ?? []), { row: a, by: shift }]);
  }
  for (let round = 0; round < ROUNDS; round++) {
    for (const row of round % 2 ? rows : [...rows].reverse()) {
      const near = wishes.get(row);
      if (!near) continue;
      const wanted = mean(near.map(({ row: other, by }) => other.cross + by));
      const highest = Math.max(
        ...[...row.above].map(([other, room]) => other.cross + room)
      );
      const lowest = Math.min(
        ...[...row.below].map(([other, room]) => other.cross - room)
      );
      row.cross = Math.max(highest, Math.min(lowest, wanted));
    }
  }
  for (const [item, row] of rowOf) item.cross = row.cross;
}
