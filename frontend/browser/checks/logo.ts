import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { type Check, WIDE } from "../check.ts";

const BRAND = join(
  import.meta.dirname,
  "../../../custom_components/flow/brand"
);

export const logo: Check = {
  name: "Home Assistant shows our logo, and not `icon not available`",
  screen: WIDE,
  async run({ home, page, picture }) {
    const answer = page.waitForResponse(/brands\/integration\/flow\/.*\.png/);
    await page.goto(`${home.url}/config/integrations/integration/flow`);
    const response = await answer;
    const name = new URL(response.url()).pathname.split("/").at(-1)!;
    // Without a file of ours, Home Assistant sends another picture.
    const ours = await readFile(join(BRAND, name.replace("logo", "icon")));
    assert.ok(ours.equals(await response.body()), name);
    await page.locator("#ha-launch-screen").waitFor({ state: "detached" });
    await picture("logo");
  },
};
