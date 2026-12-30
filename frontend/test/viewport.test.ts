import assert from "node:assert/strict";
import { test } from "node:test";

import {
  BESIDE,
  beside,
  centerOn,
  middleOf,
  roomBeside,
} from "../src/canvas/viewport.ts";

test("the map brings a place to the middle, without zooming", () => {
  const size = { width: 800, height: 600 };
  const view = centerOn({ x: 5, y: 5, zoom: 0.5 }, { x: 1000, y: 200 }, size);
  assert.deepEqual(view, { x: -100, y: 200, zoom: 0.5 });
  assert.deepEqual(middleOf(view, size), { x: 1000, y: 200 });
});

const space = { x: 0, y: 56, width: 1000, height: 600 };
const at = (x: number, y = 100) => ({ x, y, width: 230, height: 84 });
const covers = (x: number, node: { x: number; width: number }) =>
  x < node.x + node.width && x + BESIDE > node.x;

test("the window is next to its node, on the side where there is room", () => {
  assert.ok(beside(at(100), 300, space).x > 330);
  assert.ok(beside(at(700), 300, space).x + BESIDE < 700);
  // Next to the top of the node, but never off the screen.
  assert.equal(beside(at(100), 300, space).y, 100);
  assert.ok(beside(at(100, 600), 300, space).y + 300 < 56 + 600);
  assert.ok(beside(at(100, -200), 300, space).y > 56);
});

test("the drawing makes room when the window fits on neither side", () => {
  assert.equal(roomBeside(at(100), space), 0);
  assert.equal(roomBeside(at(700), space), 0);
  for (let x = 0; x <= 770; x += 10) {
    const node = at(x);
    const moved = { ...node, x: x + roomBeside(node, space) };
    const place = beside(moved, 300, space);
    assert.ok(!covers(place.x, moved), `covers a node at ${x}`);
    assert.ok(place.x >= 0 && place.x + BESIDE <= space.width);
  }
});
