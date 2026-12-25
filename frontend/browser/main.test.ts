/** Try the panel in a real browser. Start it with scripts/browser_check. */

import assert from "node:assert/strict";
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { after, before, test } from "node:test";

import { type Browser, chromium, type Page } from "playwright-core";

import { text } from "../src/strings/index.ts";
import type { Check, Context } from "./check.ts";
import { CHECKS } from "./checks/index.ts";
import { type Home, startHome } from "./home.ts";

const PICTURES = join(import.meta.dirname, "pictures");

let home: Home;
let browser: Browser;

before(async () => {
  await rm(PICTURES, { recursive: true, force: true });
  await mkdir(PICTURES, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env["CHROME"],
    // Chrome cannot make its own sandbox inside a container.
    args: ["--no-sandbox"],
  });
  home = await startHome();
});

after(async () => {
  await browser?.close();
  await home?.stop();
});

function contextOf(page: Page, { language = "en" }: Check["screen"]): Context {
  const node: Context["node"] = (id) =>
    page.locator(`button.node[data-id="${id}"]`);
  return {
    home,
    page,
    node,
    button: (key, values) =>
      page.getByRole("button", {
        name: text(language, key, values),
        exact: true,
      }),
    async open(flow) {
      await page.goto(`${home.url}/flows/${flow}`);
      await page.locator("button.node").first().waitFor();
    },
    async drag(from, [x, y]) {
      const box = (await from.boundingBox())!;
      // Not on a dot.
      const at = { x: box.x + box.width / 3, y: box.y + box.height / 3 };
      await page.mouse.move(at.x, at.y);
      await page.mouse.down();
      await page.mouse.move(at.x + x, at.y + y, { steps: 5 });
      await page.mouse.up();
    },
    async picture(name) {
      await page.screenshot({ path: join(PICTURES, `${name}.png`) });
    },
  };
}

for (const { name, screen, run } of CHECKS) {
  test(name, async () => {
    await home.reset();
    const { width, height, dark, touch = false, language = "en" } = screen;
    const window = await browser.newContext({
      viewport: { width, height },
      colorScheme: dark ? "dark" : "light",
      hasTouch: touch,
      isMobile: touch,
      locale: language,
    });
    await window.addInitScript(
      ([tokens, chosen]) => {
        localStorage.setItem("hassTokens", tokens!);
        localStorage.setItem("selectedLanguage", JSON.stringify(chosen));
      },
      [home.tokens, language]
    );
    const page = await window.newPage();
    const errors: string[] = [];
    // Home Assistant has some of its own, so only those of the panel.
    page.on("pageerror", ({ stack = "" }) => {
      if (stack.includes("flow-panel")) errors.push(stack);
    });
    const context = contextOf(page, screen);
    try {
      await run(context);
      assert.deepEqual(errors, []);
    } catch (error) {
      await context.picture(`failed-${CHECKS.findIndex((c) => c.run === run)}`);
      throw error;
    } finally {
      await window.close();
    }
  });
}
