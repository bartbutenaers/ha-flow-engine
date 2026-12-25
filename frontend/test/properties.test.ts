import assert from "node:assert/strict";
import { test } from "node:test";

import { fromForm, schemaOf, toForm } from "../src/edit/properties/form.ts";

test("the form shows what counts when nothing is set", () => {
  assert.deepEqual(
    toForm({ alias: "A", max_exceeded: "SILENT", initial_state: false }),
    {
      alias: "A",
      mode: "single",
      max: 10,
      max_exceeded: "silent",
      max_steps: 1000,
      initial_state: "off",
    }
  );
});

test("only what somebody chose is kept", () => {
  const old = { alias: "A", mode: "queued", max: 10, max_exceeded: "SILENT" };
  const form = toForm(old);
  // Written with the same value as the default, and not touched.
  assert.deepEqual(fromForm(old, form), old);
  assert.deepEqual(
    fromForm(old, { ...form, mode: "single", description: "" }),
    {
      alias: "A",
      max: 10,
      max_exceeded: "SILENT",
    }
  );
  assert.equal(
    fromForm(old, { ...form, initial_state: "on" })["initial_state"],
    true
  );
  assert.equal(
    "initial_state" in fromForm({ initial_state: true }, toForm({})),
    false
  );
});

test("the form only asks what means something", () => {
  const names = (mode: string) =>
    schemaOf(toForm({ mode }), (key) => key).map(({ name }) => name);
  assert.deepEqual(names("single"), ["alias", "description", "mode", ""]);
  assert.deepEqual(names("queued"), [
    "alias",
    "description",
    "mode",
    "max",
    "",
  ]);
});
