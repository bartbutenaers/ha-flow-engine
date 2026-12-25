import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeNode,
  explainNode,
  explainStep,
  nodeTitle,
} from "../src/explain.ts";
import { duration, errorText } from "../src/format.ts";
import { toYaml } from "../src/yaml.ts";
import type {
  FlowNode,
  Hass,
  NodeType,
  Outcome,
  Run,
  Settings,
  Step,
} from "../src/types.ts";

const hass = (language = "nl") =>
  ({
    language,
    config: { time_zone: "Europe/Brussels" },
    locale: { time_format: "24", time_zone: "server" },
    states: {
      "sensor.lux": {
        attributes: { friendly_name: "Licht", unit_of_measurement: "lx" },
      },
      "binary_sensor.motion": { attributes: { friendly_name: "Beweging" } },
    },
    formatEntityState: (state: { attributes: Settings }, value: string) =>
      ({ on: "aan", off: "uit" })[value] ??
      `${value} ${String(state.attributes["unit_of_measurement"] ?? "")}`.trim(),
  }) as unknown as Hass;

const node = (type: NodeType, config: Settings): FlowNode => ({
  type,
  enabled: true,
  links: {},
  config,
});
const step = (
  outcome: Outcome,
  details: Step["details"] = {},
  error: string | null = null
): Step => ({
  node: "n",
  started: "2026-12-24T20:14:03+00:00",
  finished: "2026-12-24T20:14:13+00:00",
  outcome,
  error: error === null ? null : { message: error },
  details,
});

const dark = node("condition", {
  condition: "numeric_state",
  entity_id: "sensor.lux",
  below: 30,
});

test("a condition tells what was measured and what was wanted", () => {
  const no = step("no", {
    "": { result: { result: false } },
    "entity_id/0": {
      result: { result: false, state: 45, wanted_state_below: 30 },
    },
  });
  assert.equal(
    explainStep(hass(), dark, no),
    "Nee: het was 45 lx, gevraagd onder 30"
  );
  assert.equal(
    explainStep(hass("en"), dark, no),
    "No: it was 45 lx, wanted below 30"
  );
  const yes = step("yes", {
    "entity_id/0": { result: { result: true, state: 12 } },
  });
  assert.equal(explainStep(hass(), dark, yes), "Ja: 12 lx, gevraagd onder 30");
  assert.match(
    explainStep(hass(), dark, step("no", {}, "unknown entity")),
    /unknown entity/
  );
});

test("a state condition uses the words of Home Assistant", () => {
  const motion = node("condition", {
    condition: "state",
    entity_id: "binary_sensor.motion",
    state: "on",
  });
  const no = step("no", {
    "entity_id/0": { result: { state: "off", wanted_state: "on" } },
  });
  assert.equal(
    explainStep(hass(), motion, no),
    "Nee: het was uit, gevraagd aan"
  );
});

test("a condition with several parts only tells yes or no", () => {
  const both = node("condition", { or: [] });
  const details = {
    "conditions/0/entity_id/0": { result: { state: "a" } },
    "conditions/1/entity_id/0": { result: { state: "b" } },
  };
  assert.equal(explainStep(hass(), both, step("no", details)), "Nee");
});

test("triggers, actions and waits", () => {
  const trigger = node("trigger", { trigger: "state" });
  const motion = {
    platform: "state",
    entity_id: "binary_sensor.motion",
    to_state: "on",
  };
  assert.equal(
    explainStep(hass(), trigger, step("done", { trigger: motion })),
    "Beweging werd aan om 21:14:03"
  );
  assert.match(
    explainStep(hass(), trigger, step("done", { trigger: { platform: null } })),
    /hand/
  );
  const light = node("action", { action: "light.turn_on" });
  assert.equal(explainStep(hass(), light, step("done")), "Gedaan om 21:14:03");
  assert.equal(
    explainStep(hass(), light, step("error", {}, "stuk")),
    "Mislukt: stuk"
  );
  assert.match(
    explainStep(hass(), node("wait", { delay: 10 }), step("done")),
    /10 sec\.? gewacht/
  );
  assert.equal(
    explainStep(hass(), node("wait_for_all", {}), step("running")),
    "Wacht op de andere paden"
  );
});

test("repeating and waiting too long", () => {
  const repeat = node("repeat", { repeat: { count: 3 } });
  const round = (result: Settings) =>
    explainStep(hass(), repeat, step("yes", { repeat: { result } }));
  assert.equal(round({ index: 2, count: 3 }), "Ronde 2 van 3");
  assert.equal(round({ index: 2, count: 3, item: "a" }), "Ronde 2 van 3: a");
  assert.equal(round({ index: 2, count: null }), "Ronde 2");
  assert.equal(round({ finished: true, count: 3 }), "Klaar na 3 keer");
  assert.equal(describeNode(hass(), repeat), "3 keer");
  const wait = node("wait", { wait_for_trigger: [], timeout: 5 });
  assert.equal(explainStep(hass(), wait, step("no")), "Te lang gewacht");
});

test("a node that was not reached says so", () => {
  const run = { steps: [], visits: {}, links: [] } as unknown as Run;
  assert.equal(explainNode(hass(), "n", dark, run), "Niet uitgevoerd");
});

test("descriptions of nodes", () => {
  assert.equal(describeNode(hass(), dark), "Licht onder 30");
  const describe = (type: NodeType, config: Settings) =>
    describeNode(hass(), node(type, config));
  assert.match(describe("wait", { delay: "00:05:00" }), /^5 min/);
  assert.match(describe("wait", { delay: { minutes: 90 } }), /^1 u.* 30 min/);
  assert.equal(
    describe("action", {
      action: "light.turn_on",
      target: { entity_id: "light.x" },
    }),
    "light.turn_on · light.x"
  );
  assert.equal(
    describe("trigger", { trigger: "time", at: "22:00:00" }),
    "time · 22:00:00"
  );
  assert.equal(nodeTitle("lamp_aan", node("action", {})), "Lamp aan");
  assert.equal(
    nodeTitle("x", node("action", { alias: "Mijn lamp" })),
    "Mijn lamp"
  );
  assert.match(duration(hass(), 0.5), /0,5/);
});

test("settings are shown as YAML", () => {
  assert.equal(
    toYaml({
      a: { to: "on", ids: ["x.y", "z"], none: null, list: [{ b: 1, c: [] }] },
    }),
    'a:\n  to: "on"\n  ids:\n    - x.y\n    - z\n  none:\n  list:\n    - b: 1\n      c: []'
  );
});

test("an error is shown in the language of the person, if it can", () => {
  const texts: Record<string, string> = {
    "component.flow.exceptions.no_trigger.message":
      "De flow heeft geen trigger",
  };
  const page = { ...hass(), localize: (key: string) => texts[key] ?? "" };
  const error = {
    message: "The flow has no trigger",
    translation_domain: "flow",
    translation_key: "no_trigger",
  };
  assert.equal(errorText(error, page), "De flow heeft geen trigger");
  // From an older or another integration, without a text.
  assert.equal(
    errorText({ ...error, translation_key: "new" }, page),
    "The flow has no trigger"
  );
  assert.equal(errorText({ message: "disk" }, page), "disk");
  assert.equal(errorText("odd", page), "odd");
});
