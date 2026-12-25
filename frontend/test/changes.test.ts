import assert from "node:assert/strict";
import { test } from "node:test";

import { addNode } from "../src/edit/changes/add.ts";
import { copyNodes, pasteNodes } from "../src/edit/changes/copy.ts";
import {
  disconnectNodes,
  isConnected,
} from "../src/edit/changes/disconnect.ts";
import { alignNodes } from "../src/edit/changes/move.ts";
import { removeNodes } from "../src/edit/changes/remove.ts";
import { changeNode } from "../src/edit/changes/settings.ts";
import { kindFor } from "../src/nodes/index.ts";
import type { Flow, FlowNode, Settings } from "../src/types.ts";

const node = (config: Settings, links: FlowNode["links"] = {}): FlowNode => ({
  type: kindFor(config).type,
  enabled: true,
  links,
  config,
});

const flow = {
  flow_id: "one",
  layout: { start: [0, 0], dark: [320, 0], on: [640, 0] },
  nodes: {
    start: node({ trigger: "event" }, { next: ["dark"] }),
    dark: node({ condition: "sun" }, { then: ["on"] }),
    on: node({ action: "light.turn_on" }, { on_error: ["on", "dark"] }),
  },
} as unknown as Flow;

test("a new node goes behind the chosen one, on the side that is free", () => {
  const { flow: next, id } = addNode(flow, { action: "light.turn_on" }, "dark");
  assert.equal(id, "light_turn_on");
  assert.deepEqual(next.nodes["dark"]!.links, { then: ["on"], else: [id] });
  // Not on top of the node that is there already.
  assert.deepEqual(next.layout![id], [640, 116]);
  assert.equal(
    addNode(next, { action: "light.turn_on" }).id,
    "light_turn_on_2"
  );
  assert.equal(addNode(flow, { delay: 5 }).id, "delay");
  assert.equal(addNode(flow, { alias: "É, on!", delay: 5 }).id, "on_2");
  assert.deepEqual(flow.nodes["dark"]!.links, { then: ["on"] });
});

test("a new node is only tied when that is sure to be meant", () => {
  const after = addNode(flow, { stop: "" }, "start");
  assert.deepEqual(after.flow.nodes["start"]!.links, { next: ["dark"] });
  const trigger = addNode(flow, { trigger: "sun" }, "on");
  assert.deepEqual(trigger.flow.nodes["on"]!.links, flow.nodes["on"]!.links);
  assert.deepEqual(trigger.flow.layout![trigger.id], [0, 116]);
});

test("the steps inside a loop are not kept, they are nodes here", () => {
  const { flow: next, id } = addNode(flow, {
    repeat: { count: 2, sequence: [] },
  });
  assert.deepEqual(next.nodes[id]!.config, { repeat: { count: 2 } });
});

test("other settings keep the connections that are still possible", () => {
  const wait = { wait_template: "x", timeout: 5 };
  let next = changeNode(flow, "on", wait);
  next.nodes["on"]!.links.else = ["dark"];
  next = changeNode(next, "on", { wait_template: "x" });
  assert.deepEqual(next.nodes["on"]!.links, { on_error: ["on", "dark"] });
  assert.equal(
    changeNode(flow, "on", { delay: 1, enabled: false }).nodes["on"]!.enabled,
    false
  );
});

test("a node that is removed leaves nothing behind", () => {
  const next = removeNodes(flow, ["dark"]);
  assert.deepEqual(Object.keys(next.nodes), ["start", "on"]);
  assert.deepEqual(next.nodes["start"]!.links, { next: [] });
  assert.deepEqual(next.nodes["on"]!.links, { on_error: ["on"] });
  assert.deepEqual(Object.keys(next.layout!), ["start", "on"]);
  // By this the panel knows that the settings do not have to be written again.
  assert.equal(next.nodes["on"]!.config, flow.nodes["on"]!.config);
});

test("copies are tied to each other, and not to the rest", () => {
  const { flow: next, ids } = pasteNodes(flow, copyNodes(flow, ["dark", "on"]));
  assert.deepEqual(ids, ["dark_2", "on_2"]);
  assert.deepEqual(next.nodes["dark_2"]!.links, { then: ["on_2"] });
  assert.deepEqual(next.nodes["on_2"]!.links, { on_error: ["on_2", "dark_2"] });
  assert.deepEqual(next.nodes["start"], flow.nodes["start"]);
  assert.deepEqual(next.layout!["dark_2"], [370, 50]);
  // Again, so not on top of the first copy.
  const again = pasteNodes(next, copyNodes(next, ["dark_2"]));
  assert.deepEqual(again.ids, ["dark_3"]);
  assert.deepEqual(again.flow.layout!["dark_3"], [420, 100]);
});

test("nodes that were cut come back as they were", () => {
  const part = copyNodes(flow, ["dark", "on"]);
  const { flow: next, ids } = pasteNodes(
    removeNodes(flow, ["dark", "on"]),
    part
  );
  assert.deepEqual(ids, ["dark", "on"]);
  assert.deepEqual(next.nodes["dark"], flow.nodes["dark"]);
  assert.deepEqual(next.layout, flow.layout);
});

test("copied on a phone, where nodes have no places", () => {
  const part = copyNodes({ ...flow, layout: null }, ["dark", "on"]);
  const { flow: next } = pasteNodes({ ...flow, nodes: {}, layout: {} }, part);
  assert.deepEqual(next.layout, { dark: [0, 0], on: [0, 116] });
  assert.equal(pasteNodes({ ...flow, layout: null }, part).flow.layout, null);
});

test("connections are removed on both sides", () => {
  const next = disconnectNodes(flow, ["dark"]);
  assert.deepEqual(next.nodes["start"]!.links, { next: [] });
  assert.deepEqual(next.nodes["dark"]!.links, {});
  assert.deepEqual(next.nodes["on"]!.links, { on_error: ["on"] });
  assert.equal(isConnected(next, ["dark"]), false);
  assert.equal(isConnected(flow, ["start"]), true);
});

test("align moves nodes in one direction", () => {
  const uneven = {
    ...flow,
    layout: { start: [0, 40], dark: [320, 0], on: [640, 90] },
  } as Flow;
  const top = alignNodes(uneven, ["start", "on"], "y", Math.min);
  assert.deepEqual(top.layout, {
    start: [0, 40],
    dark: [320, 0],
    on: [640, 40],
  });
  const right = alignNodes(uneven, ["start", "dark"], "x", Math.max);
  assert.deepEqual(right.layout, {
    start: [320, 40],
    dark: [320, 0],
    on: [640, 90],
  });
});
