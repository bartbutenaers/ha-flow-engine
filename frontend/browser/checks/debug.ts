import assert from "node:assert/strict";

import { type Check, WIDE } from "../check.ts";

export const debug: Check = {
  name: "the debug switch of Home Assistant is also for the panel",
  screen: WIDE,
  async run({ open, button, page }) {
    const messages: string[] = [];
    page.on("console", (message) => messages.push(message.text()));
    const change = async () => {
      await open("garage");
      await button("edit").click();
      await button("select_all").click();
      await button("remove_node").click();
      await button("undo").waitFor();
      return messages.filter((message) => message.startsWith("Flows: "));
    };
    assert.deepEqual(await change(), []);
    // Where Home Assistant remembers the switch.
    await page.evaluate(() => localStorage.setItem("debugConnection", "true"));
    assert.ok((await change()).length > 0);
    // From Home Assistant itself, so we do not have to.
    assert.ok(messages.some((message) => message.includes("flow/list")));
  },
};
