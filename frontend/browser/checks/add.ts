import assert from "node:assert/strict";

import { type Check, PHONE, WIDE } from "../check.ts";

export const add: Check = {
  name: "the + in the toolbar adds every type of node",
  screen: WIDE,
  async run({ open, button, node, page, picture }) {
    const nodes = page.locator("button.node");
    const item = (name: string) =>
      page.getByRole("menuitem", { name, exact: true });
    await open("garage");
    const before = await nodes.count();
    await button("edit").click();
    await button("zoom_fit").click();
    await node("closed").click();
    await page.waitForTimeout(700);
    await button("add_node").click();
    await picture("add-menu");

    // The menu closes again without adding something.
    await page.keyboard.press("Escape");
    await item("Trigger").waitFor({ state: "hidden" });
    await button("add_node").click();
    await page.mouse.click(700, 600);
    await item("Trigger").waitFor({ state: "hidden" });
    assert.equal(await nodes.count(), before);

    // One of our own is there at once, behind the chosen node.
    await button("zoom_fit").click();
    await node("closed").click();
    const wires = await page.locator(".link").count();
    await button("add_node").click();
    await item("Repeat").click();
    assert.equal(await nodes.count(), before + 1);
    assert.equal(await page.locator(".link").count(), wires + 1);

    // The others open the dialog of Home Assistant. Every type has its own.
    const search = page.locator("add-automation-element-dialog input").first();
    let count = before + 1;
    for (const [type, name] of [
      ["Trigger", "Numeric state"],
      ["Condition", "Numeric state"],
      ["Action", "Stop"],
    ] as const) {
      /* eslint-disable no-await-in-loop -- there is one dialog */
      await button("add_node").click();
      await item(type).click();
      await search.waitFor();
      await page.waitForTimeout(500);
      await search.fill(name);
      await page.waitForTimeout(1000);
      await picture(`add-${type.toLowerCase()}`);
      await page
        .locator("add-automation-element-dialog")
        .getByText(new RegExp(`^${name}`))
        .first()
        .click();
      await nodes.nth(count).waitFor();
      count += 1;
      await search.waitFor({ state: "detached" });
      /* eslint-enable no-await-in-loop */
    }
    await picture("add-done");
  },
};

export const addPhone: Check = {
  name: "the + also works on a phone",
  screen: PHONE,
  async run({ open, button, node, page, picture }) {
    await open("garage");
    await button("edit").tap();
    await node("wait").tap();
    await page.waitForTimeout(700);
    await picture("settings-phone");
    await button("add_node").tap();
    await picture("add-phone");
    // Under the button, and not next to the screen.
    const plus = (await button("add_node").boundingBox())!;
    const list = (await page.getByRole("menu").boundingBox())!;
    assert.ok(list.x >= 0 && list.x + list.width <= PHONE.width);
    assert.ok(list.y >= plus.y + plus.height);
    await page.getByRole("menuitem").first().tap();
    await page.locator("add-automation-element-dialog input").first().waitFor();
  },
};
