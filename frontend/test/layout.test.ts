import assert from "node:assert/strict";
import { test } from "node:test";

import { edgesOf } from "../src/layout/edges.ts";
import { snap } from "../src/layout/snap.ts";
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
        // The middle of the side where the flow comes from, and all at the same dot.
        const wanted = vertical
          ? { x: place.x + SIZE.width / 2, y: place.y }
          : { x: place.x, y: place.y + SIZE.height / 2 };
        assert.ok(Math.hypot(end[0]! - wanted.x, end[1]! - wanted.y) < 0.2);
        const { at } = drawing.inputs.find(({ to }) => to === link.to)!;
        assert.deepEqual(at, wanted);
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

test("nodes that just follow each other are on one row", () => {
  const nodes: FlowNodes = {
    start: node("trigger", { next: ["fast", "wait"] }),
    fast: node("action", { next: ["together"] }),
    wait: node("wait", { next: ["slow"] }),
    slow: node("action", { next: ["together"] }),
    together: node("wait_for_all", { next: ["check"] }),
    // There is only a yes, so there is nothing that needs room below it.
    check: node("condition", { then: ["end"] }),
    end: node("action"),
  };
  for (const vertical of [false, true]) {
    const drawing = draw(nodes, SIZE, vertical);
    const row = (id: string) => drawing.nodes.get(id)![vertical ? "x" : "y"];
    assert.equal(row("wait"), row("slow"));
    assert.equal(row("together"), row("check"));
    assert.equal(row("check"), row("end"));
    assert.equal(row("start"), row("together"));
    // One way is as far above it as the other one is below it. On a phone that does not
    // fit the grid exactly.
    if (!vertical) {
      assert.equal(row("fast") + row("wait"), 2 * row("start"));
    }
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

test("a flow is drawn quickly, because that also happens while moving a node", () => {
  // The small one too: up to 80 wires, all of them look again for a better way.
  for (const [count, limit] of [
    [50, 500],
    [300, 1000],
  ] as const) {
    const many: FlowNodes = { n0: node("trigger", { next: ["n1", "n2"] }) };
    for (let index = 1; index < count; index++) {
      const next = [index * 2, index + 7]
        .filter((to) => to < count)
        .map((to) => `n${to}`);
      many[`n${index}`] = node("action", { next });
    }
    const before = performance.now();
    draw(many, SIZE);
    const time = Math.round(performance.now() - before);
    assert.ok(time < limit, `${count} nodes take ${time} ms`);
  }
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

test("every node has one input, but not when it starts the flow", () => {
  const inputs = draw(big, SIZE).inputs.map(({ to }) => to);
  assert.deepEqual(
    inputs,
    Object.keys(big).filter((id) => big[id]!.type !== "trigger")
  );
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

/** The straight parts of a path, with an arch counted as straight. */
function parts(path: string): [number, number, number, number][] {
  const result: [number, number, number, number][] = [];
  let at: number[] = [];
  for (const [, command, rest] of path.matchAll(/([MLQA])([^MLQA]*)/g)) {
    const values = numbers(rest!);
    const to = values.slice(-2);
    if (command === "L" || command === "A") {
      result.push([at[0]!, at[1]!, to[0]!, to[1]!]);
    }
    at = to;
  }
  return result;
}

/** What every drawing has to be, whatever the flow looks like. */
function check(
  nodes: FlowNodes,
  vertical: boolean,
  layout?: Record<string, unknown>
) {
  const drawing = draw(nodes, SIZE, vertical, layout ?? null);
  const all = drawing.links.map((link) => ({
    dot: `${link.from} ${link.port}`,
    to: link.to,
    parts: parts(link.path),
  }));
  for (const { dot, parts: own } of all) {
    for (const [x1, y1, x2, y2] of own) {
      const line = `${dot}: ${x1} ${y1} to ${x2} ${y2}`;
      assert.ok(Math.min(Math.abs(x1 - x2), Math.abs(y1 - y2)) < 0.2, line);
      for (const [id, { x, y }] of drawing.nodes) {
        const beside =
          Math.max(x1, x2) <= x + 0.2 ||
          Math.min(x1, x2) >= x + SIZE.width - 0.2 ||
          Math.max(y1, y2) <= y + 0.2 ||
          Math.min(y1, y2) >= y + SIZE.height - 0.2;
        assert.ok(beside, `${line} is over ${id}`);
      }
    }
  }
  // Only wires from the same dot, or to the same one, may share a part.
  all.forEach((a, index) => {
    for (const b of all.slice(index + 1)) {
      if (a.dot === b.dot || a.to === b.to) continue;
      for (const [ax1, ay1, ax2, ay2] of a.parts) {
        for (const [bx1, by1, bx2, by2] of b.parts) {
          const shared = (p1: number, p2: number, q1: number, q2: number) =>
            Math.min(Math.max(p1, p2), Math.max(q1, q2)) -
            Math.max(Math.min(p1, p2), Math.min(q1, q2));
          const together =
            Math.abs(ay1 - by1) < 3 && ay1 === ay2 && by1 === by2
              ? shared(ax1, ax2, bx1, bx2)
              : Math.abs(ax1 - bx1) < 3 && ax1 === ax2 && bx1 === bx2
                ? shared(ay1, ay2, by1, by2)
                : 0;
          assert.ok(together < 1, `${a.dot} is on ${b.dot}`);
        }
      }
    }
  });
  return drawing;
}

test("wires have right angles, and are not on a node or on each other", () => {
  for (const nodes of [big, loop]) {
    for (const vertical of [false, true]) check(nodes, vertical);
  }
});

test("the same when somebody puts the nodes anywhere", () => {
  // Not really random, so that a failure can be repeated.
  let seed = 7;
  const next = (max: number) => {
    seed = (seed * 16807) % 2147483647;
    return seed % max;
  };
  for (let round = 0; round < 40; round++) {
    const cells = Array.from({ length: 20 }, (_, index) => index);
    const layout = Object.fromEntries(
      Object.keys(big).map((id) => {
        const [cell] = cells.splice(next(cells.length), 1);
        const place = [(cell! % 5) * 340, Math.floor(cell! / 5) * 150];
        return [id, [place[0]! + next(3) * 10, place[1]! + next(3) * 10]];
      })
    );
    check(big, false, layout);
  }
});

test("wires back go between the rows, not around the outside", () => {
  const nodes: FlowNodes = {
    door: node("trigger", { next: ["wait"] }),
    evening: node("trigger", { next: ["open"] }),
    wait: node("action", { next: ["open"] }),
    open: node("condition", { then: ["warn"], else: ["done"] }),
    warn: node("action", { next: ["wait"], on_error: ["wait"] }),
    done: node("action"),
  };
  const drawing = check(nodes, false);
  const [top, bottom] = ["wait", "evening"].map((id) => drawing.nodes.get(id)!);
  const back = drawing.links.filter(({ from }) => from === "warn");
  assert.equal(back.length, 2);
  for (const { path } of back) {
    // The longest level part is what people see as the way back.
    const [, y] = parts(path).sort(
      (a, b) => Math.abs(b[2] - b[0]) - Math.abs(a[2] - a[0])
    )[0]!;
    assert.ok(y > top!.y + SIZE.height && y < bottom!.y + SIZE.height, path);
  }
});

test("a level wire gets an arch where it goes over another one", () => {
  const nodes: FlowNodes = {
    a: node("trigger", { next: ["d"] }),
    b: node("trigger", { next: ["c"] }),
    c: node("action"),
    d: node("action"),
  };
  const layout = { a: [0, 0], b: [0, 200], c: [500, 0], d: [500, 200] };
  const drawing = check(nodes, false, layout);
  const arches = drawing.links.map(({ path }) => path.split("A").length - 1);
  assert.equal(arches[0]! + arches[1]!, 1);
});

test("nodes against each other can still be drawn", () => {
  const layout = Object.fromEntries(
    Object.keys(big).map((id, index) => [id, [(index % 3) * 230, index * 20]])
  );
  assert.equal(
    draw(big, SIZE, false, layout).links.length,
    edgesOf(big).length
  );
});

test("arranged nodes are on the grid", () => {
  for (const nodes of [big, loop]) {
    const drawing = draw(nodes, SIZE);
    for (const [id, { x, y }] of drawing.nodes) {
      const [left, top] = [x - drawing.origin.x, y - drawing.origin.y];
      assert.ok(Math.abs(left - snap(left)) < 0.01, id);
      assert.ok(Math.abs(top - snap(top)) < 0.01, id);
    }
  }
});
