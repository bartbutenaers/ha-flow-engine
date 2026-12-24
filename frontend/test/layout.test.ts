import assert from "node:assert/strict";
import { test } from "node:test";

import { draw, edgesOf } from "../src/layout.ts";
import type { FlowNode, FlowNodes, NodeType } from "../src/types.ts";

const SIZE = { width: 230, height: 84 };

const node = (type: NodeType, links: FlowNode["links"] = {}): FlowNode => ({
  type, enabled: true, config: {}, links,
});

const big: FlowNodes = {
  t1: node("trigger", { next: ["c1"] }),
  t2: node("trigger", { next: ["c2"] }),
  c1: node("condition", { then: ["a1"], else: ["c2"] }),
  c2: node("condition", { then: ["a2", "a3"], else: ["stop"] }),
  a1: node("action", { next: ["a4", "all"] }),
  a2: node("action", { next: ["all"], on_error: ["stop"] }),
  a3: node("action", { next: ["a5"] }),
  a4: node("action", { next: ["last"] }),
  a5: node("action", { next: ["all"] }),
  all: node("wait_for_all", { next: ["last"] }),
  last: node("action"),
  stop: node("stop"),
};
const loop: FlowNodes = {
  start: node("trigger", { next: ["wait"] }),
  wait: node("action", { next: ["open"] }),
  open: node("condition", { then: ["warn"] }),
  warn: node("action", { next: ["wait", "warn"], on_error: ["wait"] }),
};

const numbers = (path: string) => path.match(/-?[\d.]+/g)!.map(Number);

for (const [name, nodes] of Object.entries({ big, loop })) {
  for (const vertical of [false, true]) {
    test(`${name}, ${vertical ? "down" : "right"}: fits, without overlap`, () => {
      const drawing = draw(nodes, SIZE, vertical);
      const places = [...drawing.nodes.values()];
      assert.equal(places.length, Object.keys(nodes).length);
      places.forEach((a, index) => {
        assert.ok(a.x >= 0 && a.y >= 0);
        assert.ok(a.x + SIZE.width <= drawing.width + 0.1);
        assert.ok(a.y + SIZE.height <= drawing.height + 0.1);
        for (const b of places.slice(index + 1)) {
          const apart =
            Math.abs(a.x - b.x) >= SIZE.width || Math.abs(a.y - b.y) >= SIZE.height;
          assert.ok(apart, "nodes overlap");
        }
      });
      assert.equal(drawing.links.length, edgesOf(nodes).length);
      for (const link of drawing.links) {
        const values = numbers(link.path);
        assert.ok(values.every(Number.isFinite));
        const end = values.slice(-2);
        const place = drawing.nodes.get(link.to)!;
        const wanted = vertical
          ? [place.x + SIZE.width / 2, place.y]
          : [place.x, place.y + SIZE.height / 2];
        assert.ok(Math.hypot(end[0]! - wanted[0]!, end[1]! - wanted[1]!) < 0.2);
      }
    });
  }
}

test("a node comes after everything that leads to it", () => {
  const { nodes } = draw(big, SIZE);
  for (const { from, to } of edgesOf(big)) {
    assert.ok(nodes.get(from)!.x < nodes.get(to)!.x);
  }
});

test("the yes side of a condition is above the no side", () => {
  const { nodes } = draw(big, SIZE);
  assert.ok(nodes.get("a2")!.y < nodes.get("stop")!.y);
  assert.ok(nodes.get("a1")!.y < nodes.get("c2")!.y);
});

test("an error leaves in the middle of the bottom, or of the side on a phone", () => {
  for (const vertical of [false, true]) {
    const drawing = draw(big, SIZE, vertical);
    const link = drawing.links.find((item) => item.port === "on_error")!;
    const place = drawing.nodes.get("a2")!;
    const wanted = vertical
      ? [place.x + SIZE.width, place.y + SIZE.height / 2]
      : [place.x + SIZE.width / 2, place.y + SIZE.height];
    const start = numbers(link.path).slice(0, 2);
    assert.ok(Math.hypot(start[0]! - wanted[0]!, start[1]! - wanted[1]!) < 0.2);
  }
});

test("saved places are used, but only when complete", () => {
  const layout = { start: [0, 0], wait: [400, 50], open: [800, 0], warn: [1200, 300] };
  const { nodes } = draw(loop, SIZE, false, layout);
  const [a, b] = [nodes.get("start")!, nodes.get("warn")!];
  assert.deepEqual([b.x - a.x, b.y - a.y], [1200, 300]);
  const automatic = draw(loop, SIZE).nodes;
  assert.deepEqual(draw(loop, SIZE, false, { start: [9, 9] }).nodes, automatic);
  assert.deepEqual(draw(loop, SIZE, false, { ...layout, warn: ["x"] }).nodes, automatic);
});

test("a flow with only loops and an empty flow can be drawn", () => {
  const circle = { a: node("action", { next: ["b"] }), b: node("action", { next: ["a"] }) };
  assert.equal(draw(circle, SIZE).nodes.size, 2);
  assert.equal(draw({}, SIZE).nodes.size, 0);
});

test("a large flow is drawn quickly", () => {
  const many: FlowNodes = { n0: node("trigger", { next: ["n1", "n2"] }) };
  for (let index = 1; index < 300; index++) {
    const next = [index * 2, index + 7].filter((to) => to < 300).map((to) => `n${to}`);
    many[`n${index}`] = node("action", { next });
  }
  const before = performance.now();
  draw(many, SIZE);
  assert.ok(performance.now() - before < 1000);
});
