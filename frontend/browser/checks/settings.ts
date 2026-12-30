import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const settings: Check = {
  name: "the settings of a node look like the sidebar of Home Assistant",
  screen: { ...WIDE, language: "nl" },
  async run({ open, button, node, page, picture }) {
    const aside = page.locator("flow-cards flow-settings");
    const title = aside.locator(".heading strong");
    await open("purpose");
    await button("edit").click();
    for (const [id, name] of [
      ["turned_off", "Lamp uitgezet"],
      ["bright", "Lamp is aan"],
      ["lamp", "Lamp aanzetten"],
    ] as const) {
      /* eslint-disable no-await-in-loop -- there is one sidebar */
      await button("zoom_fit").click();
      await node(id).click();
      await page.waitForTimeout(900);
      await picture(`settings-${id}`);
      assert.equal(await title.innerText(), name);
      assert.equal(await aside.locator(".handle:visible").count(), 0);
      // Only of the row, because there can be more of them in the settings.
      const arrow = aside.locator(
        "ha-card > ha-expansion-panel > .top .summary-icon"
      );
      assert.equal(await arrow.count(), 0);
      // A click on the title must not close the settings.
      await title.click();
      await page.waitForTimeout(400);
      assert.ok((await aside.boundingBox())!.height > 150);
      /* eslint-enable no-await-in-loop */
    }
    // The menu of Home Assistant is still there.
    await aside.locator("ha-dropdown ha-icon-button").first().click();
    await page.waitForTimeout(500);
    await picture("settings-menu");
    assert.ok(
      await aside.locator('ha-dropdown-item[value="duplicate"]').isVisible()
    );

    // Another action in the same node gets a new row, that must look the same.
    await aside.locator('ha-dropdown-item[value="replace"]').click();
    const dialog = page.locator("add-automation-element-dialog");
    await dialog.locator("input").first().waitFor();
    await page.waitForTimeout(500);
    await dialog.locator("input").first().fill("Lamp uitzetten");
    await dialog
      .getByText(/^Lamp uitzetten/)
      .first()
      .click();
    await title.getByText("Lamp uitzetten").waitFor();
    await page.waitForTimeout(700);
    await picture("settings-replaced");
    assert.equal(await aside.locator(".handle:visible").count(), 0);
    assert.ok((await aside.boundingBox())!.height > 150);
  },
};
