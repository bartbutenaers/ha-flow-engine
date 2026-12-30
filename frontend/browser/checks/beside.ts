import assert from "node:assert/strict";

import { type Check, type Context, WIDE } from "../check.ts";

/** The window must be on the drawing, and never cover the node that it is about. */
async function isBeside({ page, node }: Context, id: string): Promise<void> {
  const box = (await page.locator("flow-beside section").boundingBox())!;
  const at = (await node(id).boundingBox())!;
  const drawing = (await page.locator("flow-canvas").boundingBox())!;
  assert.ok(
    box.x >= at.x + at.width || box.x + box.width <= at.x,
    `the window covers ${id}`
  );
  assert.ok(box.x >= drawing.x && box.y >= drawing.y);
  assert.ok(box.x + box.width <= drawing.x + drawing.width);
  assert.ok(box.y + box.height <= drawing.y + drawing.height);
}

export const beside: Check = {
  name: "the settings open in a window next to the chosen node",
  screen: WIDE,
  async run(context) {
    const { open, button, node, page, drag, picture } = context;
    const shown = page.locator("flow-beside");
    // The page puts this in the window. It is not inside `flow-beside` itself.
    const cards = page.locator("flow-canvas > flow-cards");
    await open("garage");

    // What happened at a node is shown there too, also without editing.
    await node("wait").click();
    await cards.locator("flow-details h2").waitFor();
    await isBeside(context, "wait");
    await picture("beside-view");
    await button("close").click();
    await shown.waitFor({ state: "detached" });

    await button("edit").click();
    const all = await page
      .locator("button.node")
      .evaluateAll((nodes) =>
        nodes.map((item) => (item as HTMLElement).dataset["id"]!)
      );
    // Every type of node, so also those with fields of our own.
    for (const id of all) {
      /* eslint-disable no-await-in-loop -- there is one window */
      await button("zoom_fit").click();
      await node(id).click();
      // The editor of Home Assistant opens by itself, and makes the window higher.
      await page.waitForTimeout(700);
      const fields = cards.locator("flow-settings, flow-fields");
      assert.equal(await fields.count(), 1, `no settings for ${id}`);
      await isBeside(context, id);
      // It can lie on top of the next node.
      await button("close").click();
      /* eslint-enable no-await-in-loop */
    }

    // It stays with its node, and is out of the way during a drag.
    await button("zoom_fit").click();
    await node("wait").click();
    await page.waitForTimeout(700);
    await picture("beside-edit");
    await drag(node("wait"), [40, 60]);
    await isBeside(context, "wait");

    // Scrolling in the window must not move the drawing behind it.
    const before = await node("wait").boundingBox();
    await shown.locator(".cards").hover();
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(200);
    assert.deepEqual(await node("wait").boundingBox(), before);

    await node("wait").press("Escape");
    await shown.waitFor({ state: "detached" });
  },
};

export const besideDark: Check = {
  name: "the window next to a node is readable in the dark theme",
  screen: { ...WIDE, dark: true, language: "nl" },
  async run({ open, button, node, page, picture }) {
    await open("garage");
    await button("edit").click();
    await node("wait").click();
    await page.waitForTimeout(700);
    await picture("beside-dark");
  },
};
