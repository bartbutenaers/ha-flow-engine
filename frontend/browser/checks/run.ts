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
    // The end of the run loads the flow again, and that must not undo it.
    await page.waitForTimeout(1500);
    const last = (await node("saved").boundingBox())!;
    assert.ok(last.x + last.width < 1030, `the last node is at ${last.x}`);

    // One panel over the full height, as while editing: the runs, or a node with the runs
    // below it.
    const frame = page.locator("flow-frame");
    const title = frame.locator("h2").first();
    const box = (await frame.boundingBox())!;
    assert.ok(box.y < 80 && box.y + box.height > WIDE.height - 20);
    assert.equal(await title.innerText(), "Last runs");
    await node("failing").click();
    await page.waitForTimeout(300);
    await picture("run-node");
    assert.equal(await title.innerText(), "Failing");
    assert.match(
      await frame.locator("flow-details section").innerText(),
      /Failed/
    );
    assert.equal(await frame.locator(".run").count(), 1);
    await button("close").click();
    assert.equal(await title.innerText(), "Last runs");

    // The drawing does not jump when somebody begins to edit.
    await button("edit").click();
    await button("save").waitFor();
    assert.deepEqual(await frame.boundingBox(), box);
  },
};
