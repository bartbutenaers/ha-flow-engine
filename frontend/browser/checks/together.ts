import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const together: Check = {
  name: "people choose which flows they see together, and can change that",
  screen: WIDE,
  async run({ home, button, page, picture }) {
    const frames = page.locator(".frame");
    const names = () => frames.locator("h2").allTextContents();
    const title = (key: "tick" | "switch", name: string) =>
      page.getByRole(key === "tick" ? "checkbox" : "switch", {
        name: key === "tick" ? `Choose ${name} to` : `Turn ${name} on`,
      });

    await page.goto(`${home.url}/flows`);
    await title("tick", "Garage is open").check();
    await title("tick", "Evening").check();
    await picture("list");
    await button("open_together").click();
    await frames.nth(1).waitFor();
    assert.deepEqual(await names(), ["Garage is open", "Evening"]);
    await picture("together");

    // A node shows what it is set to do.
    await page.locator('button.node[data-id="garage/wait"]').click();
    await page.locator("flow-frame h2", { hasText: "Wait" }).waitFor();
    await picture("together-node");
    await button("close").click();

    // The switch works from here. The box itself is hidden behind what people see.
    const flowSwitch = title("switch", "Evening");
    await frames.nth(1).locator(".track").click();
    await page.waitForFunction(
      (element) => !(element as HTMLInputElement).checked,
      await flowSwitch.elementHandle()
    );
    await frames.nth(1).locator(".track").click();

    // Take one away, and get it back in two ways.
    await button("together_remove", { name: "Evening" }).click();
    await frames.nth(1).waitFor({ state: "detached" });
    assert.deepEqual(await names(), ["Garage is open"]);
    await page.goBack();
    await frames.nth(1).waitFor();
    await button("together_remove", { name: "Garage is open" }).click();
    await frames.nth(1).waitFor({ state: "detached" });
    await page.locator(".option", { hasText: "Garage is open" }).click();
    await frames.nth(1).waitFor();
    assert.deepEqual(await names(), ["Evening", "Garage is open"]);

    // The address holds the choice.
    await page.reload();
    await frames.nth(1).waitFor();
    assert.deepEqual(await names(), ["Evening", "Garage is open"]);

    await button("together_open", { name: "Evening" }).click();
    await page.waitForURL("**/flows/evening");
    await button("add_other").click();
    await page.waitForURL("**/flows/-/together/evening");
    await frames.first().waitFor();
  },
};
