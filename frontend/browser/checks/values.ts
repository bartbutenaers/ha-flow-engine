import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const values: Check = {
  name: "a value can be changed on the node itself",
  screen: WIDE,
  async run({ home, open, button, node, page, drag, picture }) {
    const pill = (id: string, name: string) =>
      page.locator(`.pills[data-id="${id}"] [data-value="${name}"]`);
    const field = page.locator("flow-value");
    const closed = () => field.waitFor({ state: "detached" });
    await open("garage");
    // Only while editing.
    assert.equal(await page.locator("button.pill").count(), 0);
    // But a node looks the same: the same words, values and dots, on the same place.
    const look = async () => {
      await button("zoom_fit").click();
      const words = await page.locator(".pills").allInnerTexts();
      return [words, await page.locator(".dot").count()];
    };
    const before = await look();
    await picture("values-look");
    await button("edit").click();
    await page.locator("button.pill").first().waitFor();
    const now = await look();
    assert.equal(now[1], before[1]);
    // The name is a button while editing, so it is in there too.
    assert.deepEqual(
      (now[0] as string[]).map((words) =>
        words.split("\n").slice(1).join("\n")
      ),
      before[0]
    );
    await picture("values");

    // Every value has a field, and none of them is off the screen.
    const all = await page.locator(".pill").count();
    assert.ok(all >= 7, `${all} values`);
    for (let index = 0; index < all; index++) {
      /* eslint-disable no-await-in-loop -- there is one window */
      const one = page.locator(".pill").nth(index);
      const place = await one.boundingBox();
      if (place!.x + place!.width > 1080) continue;
      await one.click();
      await field.locator("ha-selector").waitFor();
      await page.waitForTimeout(500);
      const box = (await field.boundingBox())!;
      assert.ok(box.height > 60, `value ${index} has no field`);
      assert.ok(box.x >= 0 && box.x + box.width <= WIDE.width);
      assert.ok(box.y >= 0 && box.y + box.height <= WIDE.height);
      await page.keyboard.press("Escape");
      await closed();
      /* eslint-enable no-await-in-loop */
    }

    // A text. The window stays while typing, also when it is empty for a moment.
    await button("zoom_fit").click();
    await pill("warn", "data.message").click();
    const input = field.locator("input, textarea").first();
    await input.fill("");
    await page.waitForTimeout(300);
    await input.fill("Close the door");
    await picture("values-text");
    await page.mouse.click(700, 650);
    await closed();
    assert.match(
      await pill("warn", "data.message").innerText(),
      /Close the door/
    );

    // A list of Home Assistant opens on top, and does not close the window.
    await pill("still_open", "entity_id").click();
    await field.locator("ha-entity-picker").first().click();
    const choice = field.getByText("input_boolean.light", { exact: true });
    await choice.first().waitFor();
    await page.waitForTimeout(500);
    await picture("values-entity");
    await choice.first().click();
    await page.waitForTimeout(500);
    assert.equal(await field.count(), 1);
    assert.equal(
      await pill("still_open", "entity_id").innerText(),
      "input_boolean.light"
    );
    await page.mouse.click(700, 650);
    await closed();

    // Pulling at a value moves the node.
    const place = (await node("wait").boundingBox())!;
    await drag(pill("wait", "delay"), [0, 60]);
    const after = (await node("wait").boundingBox())!;
    assert.ok(after.y > place.y + 30);
    assert.equal(await field.count(), 0);

    await button("save").click();
    await button("edit").waitFor();
    const saved = await home.flows();
    assert.match(saved, /Close the door/);
    assert.match(saved, /still_open:[^]*?entity_id: input_boolean\.light/);
  },
};

export const valuesDark: Check = {
  name: "values on a node are readable in the dark theme",
  screen: { ...WIDE, dark: true, language: "nl" },
  async run({ open, button, page, picture }) {
    await open("evening");
    await button("edit").click();
    await page.locator('.pills[data-id="light"] [data-value="target"]').click();
    await page.waitForTimeout(1000);
    assert.doesNotMatch(
      await page.locator('.pills[data-id="note"]').innerText(),
      /persistent_notification/
    );
    await picture("values-dark");
    // An event is no action of an integration, so the words are ours.
    await page.keyboard.press("Escape");
    await button("zoom_fit").click();
    const saved = page.locator('.pills[data-id="saved"]');
    assert.match(await saved.innerText(), /Gebeurtenis versturen\s+saved/);
    await picture("values-event");
  },
};
