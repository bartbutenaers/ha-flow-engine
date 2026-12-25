import assert from "node:assert/strict";
import { test } from "node:test";

import { addNode, changeNode, removeNode, treeKey, typeOf } from "../src/nodes.ts";
import type { Flow, FlowNode, Settings } from "../src/types.ts";

const node = (config: Settings, links: FlowNode["links"] = {}): FlowNode => ({
  type: typeOf(config),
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

test("the type of a node is the same as in the integration", () => {
  assert.equal(typeOf({ platform: "event" }), "trigger");
  assert.equal(typeOf({ or: [] }), "condition");
  assert.equal(typeOf({ wait_for_all: null }), "wait_for_all");
  assert.equal(typeOf({ variables: {} }), "variables");
  assert.equal(typeOf({ delay: 1 }), "action");
});

test("a new node goes behind the chosen one, on the side that is free", () => {
  const { flow: next, id } = addNode(flow, { action: "light.turn_on" }, "dark");
  assert.equal(id, "light_turn_on");
  assert.deepEqual(next.nodes["dark"]!.links, { then: ["on"], else: [id] });
  // Not on top of the node that is there already.
  assert.deepEqual(next.layout![id], [640, 116]);
  assert.equal(addNode(next, { action: "light.turn_on" }).id, "light_turn_on_2");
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

test("steps inside another step are for connections", () => {
  assert.equal(treeKey({ choose: [] }), "choose");
  assert.equal(treeKey({ repeat: { until: [], sequence: [] } }), "repeat");
  assert.equal(treeKey({ repeat: { count: 2, sequence: [] } }), undefined);
  const { flow: next, id } = addNode(flow, { repeat: { count: 2, sequence: [] } });
  assert.deepEqual(next.nodes[id]!.config, { repeat: { count: 2 } });
});

test("other settings keep the connections that are still possible", () => {
  const wait = { wait_template: "x", timeout: 5 };
  let next = changeNode(flow, "on", wait);
  next.nodes["on"]!.links.else = ["dark"];
  next = changeNode(next, "on", { wait_template: "x" });
  assert.deepEqual(next.nodes["on"]!.links, { on_error: ["on", "dark"] });
  assert.equal(changeNode(flow, "on", { delay: 1, enabled: false }).nodes["on"]!.enabled, false);
});

test("a node that is removed leaves nothing behind", () => {
  const next = removeNode(flow, "dark");
  assert.deepEqual(Object.keys(next.nodes), ["start", "on"]);
  assert.deepEqual(next.nodes["start"]!.links, { next: [] });
  assert.deepEqual(next.nodes["on"]!.links, { on_error: ["on"] });
  assert.deepEqual(Object.keys(next.layout!), ["start", "on"]);
  // By this the panel knows that the settings do not have to be written again.
  assert.equal(next.nodes["on"]!.config, flow.nodes["on"]!.config);
});
