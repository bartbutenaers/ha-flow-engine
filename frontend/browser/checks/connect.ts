import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const connect: Check = {
  name: "a wire can be pulled, removed and brought back",
  screen: WIDE,
  async run({ home, open, button, node, page, picture }) {
    const wires = page.locator(".link");
    await open("garage");
    const before = await wires.count();
    await button("edit").click();
    await button("zoom_fit").click();

    const dot = page.locator('.dot[data-from="closed"][data-port="next"]');
    const from = (await dot.boundingBox())!;
    const to = (await node("wait").boundingBox())!;
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x + 60, to.y + 20, { steps: 8 });
    await picture("connect");
    await page.mouse.up();
    assert.equal(await wires.count(), before + 1);

    // Click on the wire itself, because the middle of its box can be empty.
    const at = await page
      .locator(".grip")
      .last()
      .evaluate((grip: SVGPathElement) => {
        const { x, y } = grip
          .getPointAtLength(grip.getTotalLength() / 2)
          .matrixTransform(grip.getScreenCTM()!);
        return { x, y };
      });
    await page.mouse.click(at.x, at.y);
    await page.locator(".remove.round").click();
    assert.equal(await wires.count(), before);
    await button("undo").click();
    assert.equal(await wires.count(), before + 1);

    await button("save").click();
    await button("edit").waitFor();
    assert.match(await home.flows(), /closed:[^\n]*(\n {6}[^\n]*)*next: wait/);
  },
};
