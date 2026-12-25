/** One thing to try in a browser. Every check is a file of its own. */

import type { Locator, Page } from "playwright-core";

import type { TextKey } from "../src/strings/index.ts";
import type { Home } from "./home.ts";

export interface Screen {
  width: number;
  height: number;
  dark?: boolean;
  touch?: boolean;
  language?: "en" | "nl";
}

export const WIDE: Screen = { width: 1500, height: 800 };
export const PHONE: Screen = {
  width: 390,
  height: 844,
  dark: true,
  touch: true,
  language: "nl",
};

export interface Context {
  home: Home;
  page: Page;
  /** Open a flow, and wait until it is drawn. */
  open(flow: string): Promise<void>;
  /** A button or switch by its text, in the language of the screen. */
  button(key: TextKey, values?: Record<string, string | number>): Locator;
  node(id: string): Locator;
  /** Press the mouse on something, move it, and let go. */
  drag(from: Locator, by: [number, number]): Promise<void>;
  /** Keep a picture, for a person to look at. */
  picture(name: string): Promise<void>;
}

export interface Check {
  name: string;
  screen: Screen;
  run(context: Context): Promise<void>;
}
