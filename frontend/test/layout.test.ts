import assert from "node:assert/strict";
import { test } from "node:test";

import { edgesOf } from "../src/layout/edges.ts";
import { draw } from "../src/layout/index.ts";
import { portsOf } from "../src/nodes/index.ts";
import type { FlowNode, FlowNodes, NodeType } from "../src/types.ts";

const SIZE = { width: 230, height: 84 };

const node = (type: NodeType, links: FlowNode["links"] = {}): FlowNode => ({
  type,
  enabled: true,
  config: {},
  links,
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
            Math.abs(a.x - b.x) >= SIZE.width ||
            Math.abs(a.y - b.y) >= SIZE.height;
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
  const layout = {
    start: [0, 0],
    wait: [400, 50],
    open: [800, 0],
    warn: [1200, 300],
  };
  const { nodes } = draw(loop, SIZE, false, layout);
  const [a, b] = [nodes.get("start")!, nodes.get("warn")!];
  assert.deepEqual([b.x - a.x, b.y - a.y], [1200, 300]);
  const automatic = draw(loop, SIZE).nodes;
  assert.deepEqual(draw(loop, SIZE, false, { start: [9, 9] }).nodes, automatic);
  assert.deepEqual(
    draw(loop, SIZE, false, { ...layout, warn: ["x"] }).nodes,
    automatic
  );
});

test("a flow with only loops and an empty flow can be drawn", () => {
  const circle = {
    a: node("action", { next: ["b"] }),
    b: node("action", { next: ["a"] }),
  };
  assert.equal(draw(circle, SIZE).nodes.size, 2);
  assert.equal(draw({}, SIZE).nodes.size, 0);
});

test("a large flow is drawn quickly", () => {
  const many: FlowNodes = { n0: node("trigger", { next: ["n1", "n2"] }) };
  for (let index = 1; index < 300; index++) {
    const next = [index * 2, index + 7]
      .filter((to) => to < 300)
      .map((to) => `n${to}`);
    many[`n${index}`] = node("action", { next });
  }
  const before = performance.now();
  draw(many, SIZE);
  assert.ok(performance.now() - before < 1000);
});

test("every connection starts at the dot of its node", () => {
  for (const vertical of [false, true]) {
    const { links, exits } = draw(big, SIZE, vertical);
    for (const link of links) {
      const { at } = exits.find(
        (exit) => exit.from === link.from && exit.port === link.port
      )!;
      const [x, y] = numbers(link.path);
      assert.ok(
        Math.hypot(at.x - x!, at.y - y!) < 0.2,
        `${link.from} ${link.port}`
      );
    }
  }
});

test("the dots of a node are the connections it can have", () => {
  assert.deepEqual(portsOf(node("stop")), []);
  assert.deepEqual(portsOf(node("condition")), ["then", "else"]);
  assert.deepEqual(portsOf(node("action")), ["next", "on_error"]);
  const wait = { ...node("wait"), config: { wait_template: "x" } };
  assert.deepEqual(portsOf(wait), ["next", "on_error"]);
  wait.config = { wait_template: "x", timeout: 5 } as typeof wait.config;
  assert.deepEqual(portsOf(wait), ["next", "else", "on_error"]);
});

test("the origin tells how far saved places were moved", () => {
  const layout = {
    start: [100, 70],
    wait: [400, 50],
    open: [800, 60],
    warn: [1200, 300],
  };
  const { nodes, origin } = draw(loop, SIZE, false, layout);
  for (const [id, [x, y]] of Object.entries(layout)) {
    assert.deepEqual(nodes.get(id), { x: x! + origin.x, y: y! + origin.y });
  }
  // So what is saved again stays the same.
  const again = Object.fromEntries(
    [...nodes].map(([id, { x, y }]) => [id, [x, y]])
  );
  assert.deepEqual(draw(loop, SIZE, false, again).nodes, nodes);
});

test("a line to a node below and to the left goes in between", () => {
  const pair = { a: node("trigger", { next: ["b"] }), b: node("action") };
  const drawing = draw(pair, SIZE, false, { a: [300, 0], b: [250, 300] });
  const [a, b] = [drawing.nodes.get("a")!, drawing.nodes.get("b")!];
  const ys = numbers(drawing.links[0]!.path).filter((_, index) => index % 2);
  assert.ok(ys.some((y) => y > a.y + SIZE.height && y < b.y));
  assert.ok(ys.every((y) => y <= b.y + SIZE.height / 2 + 0.1));
});
