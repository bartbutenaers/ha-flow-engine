import assert from "node:assert/strict";
import { test } from "node:test";

import type { Stage } from "../src/canvas/gestures/gesture.ts";
import { moveNodes } from "../src/canvas/gestures/move-nodes.ts";
import { pinch } from "../src/canvas/gestures/pinch.ts";
import { spacing } from "../src/canvas/overlays/grid.ts";
import { GRID } from "../src/layout/snap.ts";
import { selectBox } from "../src/canvas/gestures/select-box.ts";

function stage(extra: Partial<Stage> = {}) {
  const told: [string, unknown][] = [];
  const nodes = new Map([
    ["a", { x: 40, y: 0 }],
    ["b", { x: 403, y: 0 }],
    ["c", { x: 40, y: 500 }],
  ]);
  const fake = {
    editing: true,
    narrow: false,
    snapping: true,
    selected: [],
    drawing: { nodes, origin: { x: 40, y: 0 } },
    view: { x: 0, y: 0, zoom: 0.5 },
    inside: ({ x, y }: { x: number; y: number }) => ({ x: x * 2, y: y * 2 }),
    nodeAt: (target: unknown) => target ?? undefined,
    tell: (name: string, detail: unknown) => told.push([name, detail]),
    pan: (x: number, y: number) => told.push(["pan", [x, y]]),
    zoomAt: (factor: number, point: unknown) =>
      told.push(["zoom", [factor, point]]),
    ...extra,
  } as unknown as Stage;
  return { fake, told };
}

const press = (target?: string, extra = {}) =>
  ({ clientX: 100, clientY: 100, target, ...extra }) as unknown as PointerEvent;

test("chosen nodes move together, the others stay", () => {
  const { fake, told } = stage({ selected: ["a", "b"] });
  moveNodes(fake, press("a"))!.move({ x: 113, y: 92 }, { x: 0, y: 0 });
  assert.deepEqual(told, [["nodes-moved", { a: [20, -20], b: [383, -20] }]]);
  told.length = 0;
  // Not one of the chosen ones, so only this one.
  moveNodes(fake, press("c"))!.move({ x: 108, y: 100 }, { x: 0, y: 0 });
  assert.deepEqual(told, [["nodes-moved", { c: [20, 500] }]]);
});

test("without snapping, nodes go exactly where they are put", () => {
  const { fake, told } = stage({ snapping: false });
  moveNodes(fake, press("a"))!.move({ x: 103.6, y: 98 }, { x: 0, y: 0 });
  assert.deepEqual(told, [["nodes-moved", { a: [7, -4] }]]);
});

test("the dots of the grid never get too close", () => {
  assert.equal(spacing(1), GRID);
  for (const zoom of [0.2, 0.35, 0.7, 2]) {
    const steps = spacing(zoom) / (GRID * zoom);
    assert.ok(spacing(zoom) >= 14);
    // Then every dot still is a place to snap to.
    assert.ok(Math.abs(steps - Math.round(steps)) < 1e-9);
  }
});

test("nodes only move while editing, on a wide screen", () => {
  assert.equal(
    moveNodes(stage({ editing: false }).fake, press("a")),
    undefined
  );
  assert.equal(moveNodes(stage({ narrow: true }).fake, press("a")), undefined);
  assert.equal(moveNodes(stage().fake, press()), undefined);
});

test("a box chooses what it touches", () => {
  const { fake, told } = stage();
  assert.equal(selectBox(fake, press()), undefined);
  const gesture = selectBox(fake, press(undefined, { shiftKey: true }))!;
  // From 200, 200 to 420, 50 in the drawing.
  gesture.move({ x: 210, y: 25 }, { x: 0, y: 0 });
  assert.ok(fake.box);
  gesture.end!({ x: 210, y: 25 });
  assert.deepEqual(told, [["node-selected", ["a", "b"]]]);
  assert.equal(fake.box, undefined);
  // Broken off by the browser.
  gesture.move({ x: 210, y: 25 }, { x: 0, y: 0 });
  gesture.end!();
  assert.equal(told.length, 1);
});

test("two fingers zoom around the middle", () => {
  const { fake, told } = stage();
  pinch(fake).move({ x: 200, y: 0 }, { x: 100, y: 0 }, { x: 0, y: 0 });
  assert.deepEqual(told, [
    ["pan", [50, 0]],
    ["zoom", [2, { x: 100, y: 0 }]],
  ]);
});
