import assert from "node:assert/strict";
import { test } from "node:test";

import { kindFor } from "../src/nodes/index.ts";
import type { Hass, Settings } from "../src/types.ts";
import { learn } from "../src/values/descriptions.ts";
import { nameValue } from "../src/values/name.ts";
import { read, write } from "../src/values/value.ts";

const hass = {
  language: "en",
  states: {
    "light.hall": { attributes: { friendly_name: "Hall" } },
    "light.desk": { attributes: { friendly_name: "Desk" } },
  },
  areas: { kitchen: { name: "Kitchen" } },
  services: {
    light: {
      turn_on: {
        name: "Turn on",
        target: { entity: [{ domain: ["light"] }] },
        fields: {
          transition: { selector: { number: { unit_of_measurement: "s" } } },
          advanced: {
            fields: { flash: { name: "Flash", selector: { boolean: {} } } },
          },
        },
      },
    },
  },
} as unknown as Hass;

const valuesOf = (config: Settings) =>
  kindFor(config).values?.(hass, config) ?? { values: [] };
const shown = (config: Settings) =>
  valuesOf(config).values.map((value) => value.shown);
/** Change one value, as in the small window. */
const change = (config: Settings, name: string, value: unknown) =>
  valuesOf(config)
    .values.find((item) => item.name === name)!
    .change(value);

test("a setting is changed inside others, and nothing else is", () => {
  const config = { a: 1, data: { x: 1, y: { z: 2 } }, b: 2 };
  const next = write(config, ["data", "y", "z"], 3);
  assert.equal(read(next, ["data", "y", "z"]), 3);
  assert.deepEqual(Object.keys(next), ["a", "data", "b"]);
  assert.equal(read(config, ["data", "y", "z"]), 2);
  // What is empty is left out, and false and zero are not empty.
  assert.deepEqual(write(config, ["data", "y", "z"], undefined), {
    a: 1,
    data: { x: 1 },
    b: 2,
  });
  assert.deepEqual(write({ a: 1 }, ["a"], 0), { a: 0 });
  assert.deepEqual(write({ a: 1 }, ["a"], false), { a: false });
});

test("an action reads as a sentence, with the fields of Home Assistant", () => {
  const config = {
    action: "light.turn_on",
    target: { entity_id: "light.hall", area_id: ["kitchen"] },
    data: { transition: 2, flash: true, new_field: "x" },
  };
  const { lead, values } = valuesOf(config);
  assert.equal(lead, "Turn on");
  assert.deepEqual(shown(config), ["Hall, Kitchen", "2 s", "yes", "x"]);
  assert.deepEqual(
    values.map(({ label }) => label),
    ["Target", "Transition", "Flash", "New field"]
  );
  assert.deepEqual(values[3]!.selector, { text: {} });
  assert.deepEqual(change(config, "data.transition", 5), {
    ...config,
    data: { ...config.data, transition: 5 },
  });
  // Nothing was chosen yet, so there is an empty place to click.
  assert.deepEqual(shown({ action: "light.turn_on" }), [""]);
  assert.equal(valuesOf({ action: "script.unknown" }).lead, "script.unknown");
  // Also without a target, such as for a notification.
  const localize = (key: string) =>
    key === "component.notify.services.send.name" ? "Send a message" : "";
  const message = { action: "notify.send", data: { message: "Hi" } };
  const named = { ...hass, localize } as unknown as Hass;
  assert.equal(kindFor(message).values!(named, message).lead, "Send a message");
});

test("one entity stays a plain word, and more are a list", () => {
  const config = { trigger: "state", entity_id: "light.hall", to: "on" };
  assert.deepEqual(change(config, "entity_id", ["light.desk"]), {
    ...config,
    entity_id: "light.desk",
  });
  const both = ["light.hall", "light.desk"];
  assert.deepEqual(change(config, "entity_id", both)["entity_id"], both);
});

test("triggers and conditions show what they look at", () => {
  assert.deepEqual(
    shown({
      condition: "numeric_state",
      entity_id: "light.hall",
      above: 0,
      below: 5,
      for: 60,
    }),
    ["Hall", "above 0", "below 5", "for 1 min"]
  );
  assert.deepEqual(shown({ trigger: "time", at: "22:00:00" }), ["at 22:00"]);
  assert.deepEqual(shown({ trigger: "time", at: "input_datetime.x" }), []);
  assert.deepEqual(shown({ trigger: "sun", event: "sunset" }), ["Sunset"]);
  assert.deepEqual(
    shown({
      trigger: "light.turned_on",
      target: { entity_id: "light.hall" },
      options: { for: { minutes: 2 } },
    }),
    ["Hall", "for 2 min"]
  );
  assert.deepEqual(shown({ condition: "or", conditions: [] }), []);
  // Every object has this one.
  assert.deepEqual(shown({ trigger: "constructor" }), []);
});

test("a value that is made empty does not turn the node into another type", () => {
  for (const [config, name] of [
    [{ delay: 5 }, "delay"],
    [{ stop: "Done" }, "stop"],
    [{ repeat: { count: 2 } }, "repeat.count"],
  ] as const) {
    const next = change(config, name, undefined);
    assert.equal(kindFor(next).type, kindFor(config).type);
  }
});

test("a template gets the field for templates", () => {
  const [value] = valuesOf({ delay: "{{ 1 + 1 }}" }).values;
  assert.deepEqual(value!.selector, { template: {} });
  assert.equal(value!.shown, "{{ … }}");
});

test("newer triggers have the name and fields of Home Assistant", () => {
  const dutch = {
    ...hass,
    language: "nl",
    localize: (key: string) =>
      ({
        "component.light.triggers.brightness_changed.name": "Helderheid",
        "component.light.triggers.brightness_changed.fields.offset.name":
          "Verschuiving",
      })[key] ?? "",
  } as unknown as Hass;
  learn("triggers", {
    "light.brightness_changed": {
      target: { entity: { domain: "light" } },
      fields: {
        behavior: { selector: { automation_behavior: { mode: "trigger" } } },
        offset: { selector: { duration: {} } },
        threshold: { selector: { numeric_threshold: { mode: "changed" } } },
      },
    },
  });
  const config = {
    trigger: "light.brightness_changed",
    options: {
      behavior: "each",
      for: "00:00:00",
      threshold: {
        type: "above",
        value: { number: 50, unit_of_measurement: "%" },
      },
      offset: "-00:10:00",
    },
  };
  const kind = kindFor(config);
  const { lead, values } = kind.values!(dutch, config);
  assert.equal(lead, "Helderheid");
  // No target was chosen yet. Zero and the usual behavior are not worth telling.
  assert.deepEqual(
    values.map((value) => value.shown),
    ["", "boven 50 %", "-10 min"]
  );
  assert.equal(values[2]!.label, "Verschuiving");
  assert.equal(
    kind.describe(dutch, config),
    "Helderheid · boven 50 % · -10 min"
  );
  // One that Home Assistant does not know, or not yet.
  assert.equal(
    kind.describe(hass, { trigger: "light.turned_on" }),
    "Light turned on"
  );
});

test("a threshold can have two limits, or be another entity", () => {
  const threshold = (value: Settings) =>
    shown({
      trigger: "light.brightness_changed",
      options: { threshold: value },
    })[1];
  assert.equal(
    threshold({
      type: "between",
      value_min: { number: 1 },
      value_max: { active_choice: "entity", entity: "light.hall" },
    }),
    "between 1 and Hall"
  );
  assert.equal(threshold({ type: "any" }), "any change");
});

test("events, scenes and answers have a name and can be changed", () => {
  const event = { event: "saved", event_data: { room: "hall", count: 2 } };
  assert.equal(valuesOf(event).lead, "Send event");
  assert.deepEqual(shown(event), ["saved", "hall", "2"]);
  assert.deepEqual(change(event, "event_data.count", 3), {
    event: "saved",
    event_data: { room: "hall", count: 3 },
  });
  // It stays an event, also when the name is gone for a moment.
  assert.equal(change(event, "event", undefined)["event"], "");
  assert.equal(
    kindFor(event).describe(hass, event),
    "Send event · saved · hall · 2"
  );
  assert.deepEqual(shown({ scene: "light.hall" }), ["Hall"]);
  assert.deepEqual(shown({ set_conversation_response: "Yes" }), ["Yes"]);
  // What is new in Home Assistant still says something.
  assert.equal(
    kindFor({}).describe(hass, { something_new: 1 }),
    "something_new"
  );
});

test("a device has the sentence of its integration", () => {
  const sentences: Record<string, string> = {
    "component.light.device_automation.action_type.turn_on": "Turn on",
    "component.light.device_automation.trigger_type.turned_on": "Turned on:",
    "component.light.device_automation.extra_fields.brightness_pct":
      "Brightness",
  };
  const named = {
    ...hass,
    devices: { abc: { name: "Desk lamp", name_by_user: null } },
    localize: (key: string, values?: Record<string, string>) =>
      sentences[key]
        ? `${sentences[key]} ${values?.["entity_name"] ?? ""}`.trim()
        : "",
  } as unknown as Hass;
  const device = { device_id: "abc", domain: "light", entity_id: "0f3a" };
  const action = { ...device, type: "turn_on", brightness_pct: 40 };
  const { lead, values } = kindFor(action).values!(named, action);
  assert.equal(lead, "Turn on Desk lamp");
  assert.deepEqual(
    values.map(({ label, shown: value }) => [label, value]),
    [["Brightness", "40"]]
  );
  const trigger = {
    trigger: "device",
    ...device,
    type: "turned_on",
    for: { minutes: 5 },
  };
  assert.equal(
    kindFor(trigger).describe(named, trigger),
    "Turned on: Desk lamp · for 5 min"
  );
  // An integration without a sentence for it.
  const other = {
    ...device,
    domain: "zha",
    type: "press",
    subtype: "button_1",
  };
  assert.equal(
    kindFor(other).describe(named, other),
    "Desk lamp: Press Button 1"
  );
});

test("a node can get a name, and lose it again", () => {
  const nodeOf = (config: Settings) => ({
    type: kindFor(config).type,
    enabled: true,
    links: {},
    config,
  });
  const plainName = nameValue(hass, "slow_lamp", nodeOf({ delay: 5 }));
  assert.equal(plainName.shown, "Slow lamp");
  assert.equal(plainName.value, "");
  const named = plainName.change("Pause");
  assert.deepEqual(Object.entries(named), [
    ["alias", "Pause"],
    ["delay", 5],
  ]);
  const name = nameValue(hass, "slow_lamp", nodeOf(named));
  assert.equal(name.shown, "Pause");
  // What it will be called when the field is empty.
  assert.deepEqual(name.selector, { text: { placeholder: "Slow lamp" } });
  assert.deepEqual(name.change(""), { delay: 5 });
});
