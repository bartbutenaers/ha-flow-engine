import assert from "node:assert/strict";
import { test } from "node:test";

import { draw } from "../src/layout/index.ts";
import { apart, drawTogether, mergeFlows } from "../src/layout/together.ts";
import { idsIn, togetherPath } from "../src/pages/paths.ts";
import type { Flow, FlowNode, NodeType } from "../src/types.ts";

const SIZE = { width: 230, height: 84 };
const node = (type: NodeType, links: FlowNode["links"] = {}): FlowNode => ({
  type,
  enabled: true,
  config: {},
  links,
});
const flow = (flow_id: string, layout: Flow["layout"] = null): Flow => ({
  flow_id,
  entity_id: `flow.${flow_id}`,
  alias: flow_id,
  description: null,
  mode: "single",
  nodes: {
    start: node("trigger", { next: ["lamp"] }),
    lamp: node("action", { next: ["check"] }),
    check: node("condition", { then: ["lamp"], else: ["done"] }),
    done: node("action"),
  },
  layout,
  last_run: null,
});
const places = {
  start: [-400, -100],
  lamp: [0, 200],
  check: [400, 0],
  done: [900, 300],
};
// The last one has an id that looks like a part of an address.
const flows = [flow("one"), flow("two", places), flow("a/b")];

test("every flow is inside its own frame, and frames do not touch", () => {
  for (const vertical of [false, true]) {
    const drawing = drawTogether(flows, SIZE, vertical);
    const frames = drawing.frames!;
    assert.deepEqual(
      frames.map(({ id }) => id),
      ["one", "two", "a/b"]
    );
    frames.slice(1).forEach((frame, index) => {
      const above = frames[index]!;
      assert.ok(frame.y >= above.y + above.height + 20);
    });
    for (const [id, { x, y }] of drawing.nodes) {
      const frame = frames.find((one) => one.id === apart(id).flow)!;
      assert.ok(x > frame.x && x + SIZE.width < frame.x + frame.width, id);
      // Below the name of the flow.
      assert.ok(y >= frame.y + 56, id);
      assert.ok(y + SIZE.height < frame.y + frame.height, id);
    }
    const last = frames.at(-1)!;
    assert.equal(drawing.height, last.y + last.height);
    // The drawing and the nodes have to use the same ids.
    const known = mergeFlows(flows).nodes;
    assert.deepEqual(
      [...drawing.nodes.keys()].sort(),
      Object.keys(known).sort()
    );
    for (const { from, to } of drawing.links) {
      assert.ok(known[from] && known[to]);
    }
  }
});

test("a flow looks the same as on its own", () => {
  const alone = draw(flows[1]!.nodes, SIZE, false, places);
  const drawing = drawTogether(flows, SIZE, false);
  const by = (id: string) => {
    const [a, b] = [alone.nodes.get(id)!, drawing.nodes.get(`two/${id}`)!];
    return [b.x - a.x, b.y - a.y];
  };
  for (const id of alone.nodes.keys()) assert.deepEqual(by(id), by("start"));
});

test("nodes keep the name that they have in their flow", () => {
  assert.equal(mergeFlows(flows).nodes["a/b/lamp"]!.config["alias"], "Lamp");
  assert.deepEqual(apart("a/b/lamp"), { flow: "a/b", node: "lamp" });
});

test("no flows gives an empty drawing", () => {
  const drawing = drawTogether([], SIZE, false);
  assert.equal(drawing.nodes.size, 0);
  assert.deepEqual(drawing.frames, []);
});

test("the address holds which flows are shown", () => {
  for (const ids of [[], ["one"], ["one", "a/b", "é & ?#"]]) {
    const path = togetherPath("/flows", ids);
    assert.deepEqual(idsIn(path.slice("/flows".length)), ids);
  }
  assert.deepEqual(idsIn("/-/together/one/one"), ["one"]);
  for (const other of ["", "/one", "/-/new", "/-/togetherness"]) {
    assert.equal(idsIn(other), undefined);
  }
});
