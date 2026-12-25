import assert from "node:assert/strict";

import { GRID } from "../../src/layout/snap.ts";
import { type Check, WIDE } from "../check.ts";

export const move: Check = {
  name: "a moved node snaps to the grid, and is saved there",
  screen: WIDE,
  async run({ home, open, button, node, drag, page, picture }) {
    const placeOf = async (id: string) => {
      const text = await home.flows();
      const [, x, y] = new RegExp(`${id}: \\[(-?\\d+), (-?\\d+)\\]`).exec(
        text
      )!;
      return [Number(x), Number(y)];
    };
    const save = async () => {
      await button("save").click();
      await button("edit").waitFor();
    };
    await open("garage");
    await button("edit").click();
    await button("zoom_fit").click();
    await button("grid").click();
    assert.equal(await page.locator(".grid").count(), 1);
    await drag(node("closed"), [-137, 93]);
    await picture("grid");
    await save();
    const snapped = await placeOf("closed");
    for (const at of snapped) assert.equal(at % GRID, 0);

    await button("edit").click();
    await button("snap").click();
    await drag(node("closed"), [13, 7]);
    await save();
    const [x, y] = await placeOf("closed");
    assert.ok(x! % GRID || y! % GRID, "it still snaps");

    // The browser remembers both choices.
    await open("garage");
    await button("edit").click();
    assert.equal(await button("snap").getAttribute("aria-pressed"), "false");
    assert.equal(await button("grid").getAttribute("aria-pressed"), "true");
  },
};
