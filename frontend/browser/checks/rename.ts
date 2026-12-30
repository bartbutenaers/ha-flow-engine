import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const rename: Check = {
  name: "a node gets another name with a click on its title",
  screen: WIDE,
  async run({ home, open, button, node, page, drag, picture }) {
    const title = (id: string) =>
      page.locator(`.pills[data-id="${id}"] .rename`);
    const field = page.locator("flow-value");
    const closed = () => field.waitFor({ state: "detached" });
    await open("first_test");
    // Only while editing.
    assert.equal(await page.locator(".rename").count(), 0);
    await button("edit").click();
    await button("zoom_fit").click();
    await title("slow").hover();
    await picture("rename-hover");

    // Typing works at once, and Enter closes the window.
    await title("slow").click();
    await field.locator("input").waitFor();
    await page.waitForTimeout(600);
    await page.keyboard.type("After a while");
    await picture("rename");
    await page.keyboard.press("Enter");
    await closed();
    assert.equal(
      await node("slow").locator(".title").innerText(),
      "After a while"
    );

    // Also a node without other values. Without a name it shows its id again.
    await title("together").click();
    await page.waitForTimeout(600);
    await page.keyboard.type("Both");
    assert.equal(await node("together").locator(".title").innerText(), "Both");
    await field.locator("input").fill("");
    assert.equal(await field.count(), 1);
    await page.keyboard.press("Escape");
    await closed();
    assert.equal(
      await node("together").locator(".title").innerText(),
      "Together"
    );

    // Pulling at the title moves the node.
    await button("zoom_fit").click();
    const before = (await node("wait").boundingBox())!;
    await drag(title("wait"), [0, 60]);
    assert.ok((await node("wait").boundingBox())!.y > before.y + 20);
    assert.equal(await field.count(), 0);

    await button("save").click();
    await button("edit").waitFor();
    assert.match(await home.flows(), /slow:[^]*?alias"?: "?After a while/);
  },
};
