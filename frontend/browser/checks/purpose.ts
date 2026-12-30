import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const purpose: Check = {
  name: "newer triggers and conditions have the names of Home Assistant",
  screen: { ...WIDE, language: "nl" },
  async run({ home, open, button, node, page, picture }) {
    const pills = (id: string) => page.locator(`.pills[data-id="${id}"]`);
    await open("purpose");
    await node("turned_off")
      .locator(".line", { hasText: "Lamp uitgezet" })
      .waitFor();
    await node("lamp")
      .locator(".line", { hasText: "Lamp aanzetten" })
      .waitFor();
    await picture("purpose-view");
    await button("edit").click();
    await pills("turned_off").waitFor();
    await picture("purpose");
    assert.match(
      await pills("turned_off").innerText(),
      /Lamp uitgezet\s+Kitchen lamp\s+al 5 min/
    );
    assert.match(await pills("brighter").innerText(), /boven 50 %/);
    assert.match(await pills("bright").innerText(), /Lamp is aan/);

    // The field is that of the description, so with a unit and a choice of above or below.
    const field = page.locator("flow-value");
    await pills("brighter").locator('[data-value="options.threshold"]').click();
    await field.locator("ha-selector-numeric_threshold").waitFor();
    await page.waitForTimeout(700);
    await picture("purpose-threshold");
    await field.locator('input[type="number"]').first().fill("70");
    await page.keyboard.press("Tab");
    await pills("brighter").getByText("boven 70 %").waitFor();
    await page.keyboard.press("Escape");
    await button("save").click();
    await button("edit").waitFor();
    assert.match(await home.flows(), /number"?: 70/);
  },
};
