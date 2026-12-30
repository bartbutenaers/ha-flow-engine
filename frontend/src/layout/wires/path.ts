/** Turn wires into lines on the screen: round corners, and an arch over other wires. */

import type { Point } from "../index.ts";

export interface Line {
  points: Point[];
  /** See `Wire`. */
  by: number;
  to: number;
}

const CORNER = 8;
const ARCH = 5;

/** The path of one line. Where it goes level over another one, it gets an arch. */
export function pathOf(line: Line, all: Line[]): string {
  const { points } = line;
  const last = points.length - 1;
  const parts = points.slice(1).map((to, index) => {
    const from = points[index]!;
    return {
      from,
      to,
      over: from.y === to.y ? crossings(line, from, to, all) : [],
    };
  });
  let path = `M ${text(points[0]!)}`;
  parts.forEach(({ from, to, over }, index) => {
    const step = to.x > from.x ? ARCH : -ARCH;
    for (const x of over) {
      path += ` L ${text({ x: x - step, y: to.y })}`;
      path += ` A ${ARCH} ${ARCH} 0 0 ${step > 0 ? 1 : 0} ${text({ x: x + step, y: to.y })}`;
    }
    const next = parts[index + 1];
    if (!next) {
      path += ` L ${text(points[last]!)}`;
      return;
    }
    // A round corner needs room. When there is an arch close to it, make it smaller, or
    // they run into each other.
    const size = Math.min(
      CORNER,
      distance(from, to) / 2,
      distance(to, next.to) / 2,
      ...over.map((x) => Math.abs(to.x - x) - ARCH),
      ...next.over.map((x) => Math.abs(to.x - x) - ARCH)
    );
    path += ` L ${text(toward(to, from, size))}`;
    path += ` Q ${text(to)} ${text(toward(to, next.to, size))}`;
  });
  return path;
}

/**
 * Return where a level wire crosses upright ones. Only the level one gets an arch, so
 * it is always clear which one goes over.
 */
function crossings(line: Line, from: Point, to: Point, all: Line[]): number[] {
  const right = to.x > from.x;
  const [low, high] = right ? [from.x, to.x] : [to.x, from.x];
  const found = new Set<number>();
  for (const { points, by, to: goal } of all) {
    // Wires that belong together join here, and do not go over each other.
    if (by === line.by || goal === line.to) continue;
    for (let index = 1; index < points.length; index++) {
      const [a, b] = [points[index - 1]!, points[index]!];
      const isUpright = a.x === b.x;
      const isBeside = a.x < low + ARCH + 1 || a.x > high - ARCH - 1;
      if (!isUpright || isBeside) continue;
      if (Math.min(a.y, b.y) < from.y && Math.max(a.y, b.y) > from.y) {
        found.add(a.x);
      }
    }
  }
  let previous = -Infinity;
  return [...found]
    .sort((a, b) => (right ? a - b : b - a))
    .filter((x) => {
      // Two that are close together would run into each other.
      if (Math.abs(x - previous) < 2 * ARCH) return false;
      previous = x;
      return true;
    });
}

const distance = (a: Point, b: Point) =>
  Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

function toward(from: Point, to: Point, by: number): Point {
  const part = by / (distance(from, to) || 1);
  return {
    x: from.x + (to.x - from.x) * part,
    y: from.y + (to.y - from.y) * part,
  };
}

/** One decimal is enough on a screen, and keeps the page small. */
const round = (value: number) => Math.round(value * 10) / 10;
const text = ({ x, y }: Point) => `${round(x)} ${round(y)}`;
