import assert from "node:assert/strict";

import { type Check, PHONE } from "../check.ts";

export const togetherPhone: Check = {
  name: "on a phone the flows are below each other",
  screen: PHONE,
  async run({ home, page, picture, button }) {
    await page.goto(`${home.url}/flows/-/together/garage/evening`);
    await page.locator(".frame").nth(1).waitFor();
    // Home Assistant fades out its logo first.
    await page.locator("#ha-launch-screen").waitFor({ state: "detached" });
    const wide = await page.evaluate(() => document.body.scrollWidth);
    assert.ok(wide <= PHONE.width, `${wide} pixels wide`);
    await picture("together-phone");
    await button("zoom_fit").tap();
    await picture("together-phone-all");
    // Nothing may end up behind the buttons.
    const last = (await page.locator(".frame").last().boundingBox())!;
    const buttons = (await page.locator(".zoom").boundingBox())!;
    assert.ok(last.y + last.height <= buttons.y);
  },
};
