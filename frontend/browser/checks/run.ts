import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const run: Check = {
  name: "a started flow shows what happened",
  screen: WIDE,
  async run({ open, button, node, page, picture }) {
    await open("evening");
    await button("start").click();
    await page.locator(".node.is-done", { hasText: "Saved" }).waitFor();
    assert.match((await node("failing").getAttribute("class"))!, /is-error/);
    // Everything ran, so every wire was followed.
    assert.equal(await page.locator(".link:not(.taken)").count(), 0);
    await button("zoom_fit").click();
    await picture("run");
  },
};
