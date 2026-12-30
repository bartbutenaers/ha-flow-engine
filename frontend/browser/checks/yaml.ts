import assert from "node:assert/strict";

import { type Check, PHONE, WIDE } from "../check.ts";

export const yaml: Check = {
  name: "the flow can be seen as text, also before saving",
  screen: WIDE,
  async run({ home, open, button, node, page, picture }) {
    const text = page.locator("flow-yaml pre");
    const closed = () => text.waitFor({ state: "detached" });
    await open("garage");
    await button("yaml").click();
    await text.waitFor();
    await picture("yaml");
    // As it is in the file, so in the way that somebody wrote it.
    assert.ok((await home.flows()).includes((await text.innerText()).trim()));

    // Without permission for the clipboard the text is at least selected.
    await page.locator("flow-yaml footer button").click();
    await page.waitForTimeout(300);
    assert.notEqual(await page.locator("flow-yaml footer").innerText(), "Copy");
    await page.keyboard.press("Escape");
    await closed();

    await button("edit").click();
    const before = await home.flows();
    await button("zoom_fit").click();
    await node("warn").click();
    await page.keyboard.press("Delete");
    await button("yaml").click();
    await text.waitFor();
    await picture("yaml-unsaved");
    const unsaved = await text.innerText();
    assert.doesNotMatch(unsaved, /warn/);
    assert.match(unsaved, /layout:/);
    // Keys in the window are not for the drawing behind it.
    const count = await page.locator("button.node").count();
    await page.keyboard.press("Control+a");
    await page.keyboard.press("Delete");
    await button("close").click();
    await closed();
    assert.equal(await page.locator("button.node").count(), count);
    assert.equal(await home.flows(), before);

    await button("save").click();
    await button("edit").waitFor();
    assert.ok((await home.flows()).includes(unsaved.trim()));
  },
};

export const yamlPhone: Check = {
  name: "the text of a flow fits on a phone",
  screen: PHONE,
  async run({ open, button, page, picture }) {
    await open("garage");
    await button("yaml").tap();
    const box = (await page.locator("flow-yaml .window").boundingBox())!;
    await picture("yaml-phone");
    assert.ok(box.x >= 0 && box.x + box.width <= PHONE.width);
    assert.ok(box.y >= 0 && box.y + box.height <= PHONE.height);
  },
};
