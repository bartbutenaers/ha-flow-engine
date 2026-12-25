import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  kindFor,
  KINDS,
  kindOf,
  portsOf,
  portText,
} from "../src/nodes/index.ts";
import type { FlowNode, NodeType, Port, Settings } from "../src/types.ts";

interface Example {
  config: Settings;
  type: NodeType;
  links: Port[];
}

// The integration is tested with the same list, see tests/test_nodes.py.
const examples = JSON.parse(
  readFileSync(new URL("../../tests/node_types.json", import.meta.url), "utf8")
) as Example[];

test("the types and connections are the same as in the integration", () => {
  for (const { config, type, links } of examples) {
    assert.equal(kindFor(config).type, type, JSON.stringify(config));
    const node: FlowNode = { type, enabled: true, links: {}, config };
    assert.deepEqual(portsOf(node), links, JSON.stringify(config));
  }
  assert.deepEqual(
    new Set(examples.map(({ type }) => type)),
    new Set(KINDS.map(({ type }) => type))
  );
});

test("a type from a newer integration is still shown", () => {
  assert.equal(kindOf({ type: "new" as NodeType }).type, "action");
});

test("the word next to a connection depends on the type", () => {
  const word = (type: NodeType, port: Port) =>
    portText({ type, enabled: true, links: {}, config: {} }, port);
  assert.equal(word("condition", "then"), "yes");
  assert.equal(word("repeat", "then"), "again");
  assert.equal(word("repeat", "else"), "finished");
  assert.equal(word("wait", "else"), "late");
  assert.equal(word("wait", "next"), "port_next");
  assert.equal(word("action", "on_error"), "error");
});

test("what a flow does with connections cannot be added as a node", () => {
  const refused = (config: Settings) => kindFor(config).refuses?.(config);
  assert.equal(refused({ choose: [] }), "choose");
  assert.equal(refused({ triggers: [] }), "triggers");
  assert.equal(refused({ repeat: { until: [], sequence: [] } }), "repeat");
  assert.equal(refused({ repeat: { count: 2, sequence: [] } }), undefined);
  assert.equal(refused({ delay: 5 }), undefined);
});

test("the own fields of a repeat change only that part", () => {
  const { editor } = kindOf({ type: "repeat" });
  assert.ok(typeof editor === "function");
  const [count] = editor({ alias: "Twice", repeat: { count: 2 } });
  assert.deepEqual(count!.change(3), { alias: "Twice", repeat: { count: 3 } });
  assert.deepEqual(count!.change(undefined), { alias: "Twice", repeat: null });
  const [items] = editor({ repeat: { for_each: ["a"] } });
  assert.deepEqual(items!.value, { for_each: ["a"] });
  assert.deepEqual(items!.change({ count: 1 }), { repeat: { count: 1 } });
});
