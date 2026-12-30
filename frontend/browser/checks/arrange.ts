import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const arrange: Check = {
  name: "the button to arrange puts nodes that follow each other on one row",
  screen: WIDE,
  async run({ open, button, node, drag, picture }) {
    const top = async (id: string) => (await node(id).boundingBox())!.y;
    await open("first_test");
    await button("edit").click();
    await button("zoom_fit").click();
    await drag(node("slow"), [0, 90]);
    assert.ok(Math.abs((await top("slow")) - (await top("wait"))) > 40);
    await button("arrange").click();
    await button("zoom_fit").click();
    await picture("arrange");
    for (const [a, b] of [
      ["wait", "slow"],
      ["start", "together"],
      ["together", "end"],
    ] as const) {
      // eslint-disable-next-line no-await-in-loop -- one after the other is fine
      assert.ok(Math.abs((await top(a)) - (await top(b))) < 1, `${a} and ${b}`);
    }
  },
};
