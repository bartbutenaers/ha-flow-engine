import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const dark: Check = {
  name: "the dark theme has light words on a dark drawing",
  screen: { ...WIDE, dark: true },
  async run({ open, node, page, picture }) {
    await open("garage");
    const light = (values: string) => {
      const [red, green, blue] = values.match(/\d+(\.\d+)?/g)!.map(Number);
      return (red! + green! + blue!) / 3;
    };
    const back = await page
      .locator(".stage")
      .evaluate((stage) => getComputedStyle(stage).backgroundColor);
    const words = await node("wait")
      .locator(".title")
      .evaluate((title) => getComputedStyle(title).color);
    assert.ok(light(back) < 80, back);
    assert.ok(light(words) > 170, words);
    await picture("dark");
  },
};
