import assert from "node:assert/strict";
import { test } from "node:test";

import { subtitleOf, titleOf } from "../src/edit/title.ts";
import { kindFor } from "../src/nodes/index.ts";
import type { Hass, Settings } from "../src/types.ts";

const names: Record<string, string> = {
  "component.light.services.turn_on.name": "Turn on light",
  "component.light.triggers.turned_on.name": "Light turned on",
  "ui.panel.config.automation.editor.triggers.type.state.label": "State",
  "ui.panel.config.automation.editor.conditions.type.numeric_state.label":
    "Numeric state",
  "ui.panel.config.automation.editor.actions.type.delay.label": "Wait for time",
};
const hass = {
  language: "en",
  states: {},
  localize: (key: string) => names[key] ?? "",
} as unknown as Hass;
const nodeOf = (config: Settings, enabled = true) => ({
  type: kindFor(config).type,
  enabled,
  links: {},
  config,
});

test("the title is what Home Assistant calls this kind", () => {
  for (const [config, title] of [
    [{ action: "light.turn_on" }, "Turn on light"],
    [{ action: "script.unknown" }, "script.unknown"],
    [{ trigger: "light.turned_on" }, "Light turned on"],
    [{ platform: "state" }, "State"],
    [{ condition: "numeric_state" }, "Numeric state"],
    [{ alias: "Pause", delay: 5 }, "Wait for time"],
    [{ something_new: 1 }, "Action"],
    [{ repeat: { count: 2 } }, "Repeat"],
  ] as [Settings, string][]) {
    assert.equal(titleOf(hass, nodeOf(config)), title);
  }
});

test("under the title is the type, and if it is switched off", () => {
  const config = { action: "light.turn_on" };
  assert.equal(subtitleOf(hass, nodeOf(config)), "Action");
  assert.match(subtitleOf(hass, nodeOf(config, false)), /^Action · ./);
  assert.equal(subtitleOf(hass, nodeOf({ wait_for_all: null })), "");
});
