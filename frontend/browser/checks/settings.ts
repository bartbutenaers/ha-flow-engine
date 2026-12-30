import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const settings: Check = {
  name: "the settings of a node look like the sidebar of Home Assistant",
  screen: { ...WIDE, language: "nl" },
  async run({ open, button, node, page, picture }) {
    const aside = page.locator("flow-cards flow-settings");
    const frame = page.locator("flow-frame");
    const title = frame.locator("h2");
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
    // The panel has the full height, and the title and menu stay when it scrolls.
    const box = (await frame.boundingBox())!;
    assert.ok(box.y < 80 && box.y + box.height > WIDE.height - 20);
    await aside.getByText("Aanvullende opties").click();
    await page.waitForTimeout(500);
    await page.setViewportSize({ ...WIDE, height: 480 });
    await aside.getByText("Entiteiten").hover();
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(300);
    await picture("settings-scrolled");
    const menu = aside.locator("ha-dropdown ha-icon-button").first();
    const at = (await menu.boundingBox())!;
    assert.ok(at.y > box.y && at.y < box.y + 30, `the menu is at ${at.y}`);
    assert.ok(at.x + at.width > box.x + box.width - 20);

    assert.ok((await aside.boundingBox())!.y < box.y, "nothing was scrolled");
    await page.setViewportSize(WIDE);

    // The edge can be moved, and that is remembered.
    const edge = (await page.locator("flow-resize").boundingBox())!;
    await page.mouse.move(edge.x + 12, edge.y + 200);
    await page.mouse.down();
    await page.mouse.move(edge.x + 12 - 100, edge.y + 200, { steps: 4 });
    await picture("settings-resize");
    await page.mouse.up();
    const wider = (await frame.boundingBox())!.width;
    assert.ok(Math.abs(wider - box.width - 100) < 3, `${wider} wide`);
    await page.locator("flow-resize").dblclick();
    await page.waitForTimeout(200);
    assert.equal((await frame.boundingBox())!.width, box.width);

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

    // The cross closes it, and shows the settings of the flow.
    await frame.locator("header .round").first().click();
    await title.getByText("Flow").waitFor();
    await picture("settings-flow");
  },
};
