import assert from "node:assert/strict";

import { type Check, PHONE } from "../check.ts";

export const phone: Check = {
  name: "on a phone the flow goes down, and can be connected with a finger",
  screen: PHONE,
  async run({ open, button, node, page, picture }) {
    await open("garage");
    const [first, second] = [
      (await node("opened").boundingBox())!,
      (await node("wait").boundingBox())!,
    ];
    assert.ok(second.y > first.y + first.height);
    // Otherwise the page moves sideways.
    const wide = await page.evaluate(() => document.body.scrollWidth);
    assert.ok(wide <= PHONE.width, `${wide} pixels wide`);

    // Only we may move the drawing. When the browser does it too, a tap ends up elsewhere.
    const moved = await page.locator(".stage").evaluate((stage) => {
      stage.scrollTop = 100;
      return stage.scrollTop;
    });
    assert.equal(moved, 0);
    await node("wait").tap();
    await page.waitForTimeout(300);
    await picture("phone-view");
    await button("close").tap();

    const before = await page.locator(".link").count();
    await button("edit").tap();
    await button("zoom_fit").tap();
    // Nodes cannot be moved here.
    assert.equal(await button("snap").count(), 0);
    await page.locator('.dot[data-from="closed"][data-port="next"]').tap();
    await node("wait").tap();
    assert.equal(await page.locator(".link").count(), before + 1);
    await picture("phone");
  },
};
