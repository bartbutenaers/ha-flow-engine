import assert from "node:assert/strict";
import { test } from "node:test";

import { centerOn, middleOf } from "../src/canvas/viewport.ts";

test("the map brings a place to the middle, without zooming", () => {
  const size = { width: 800, height: 600 };
  const view = centerOn({ x: 5, y: 5, zoom: 0.5 }, { x: 1000, y: 200 }, size);
  assert.deepEqual(view, { x: -100, y: 200, zoom: 0.5 });
  assert.deepEqual(middleOf(view, size), { x: 1000, y: 200 });
});
