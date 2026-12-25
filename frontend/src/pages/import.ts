import { html } from "lit";

import "./flow-import.ts";
import type { Page } from "./page.ts";
import { PATHS } from "./paths.ts";

/** Turn an automation into a flow. */
export const importPage: Page = {
  shows: ({ path }) => path === `/${PATHS.import}`,
  render: ({ hass, base, narrow }) =>
    html`<flow-import
      .hass=${hass}
      .base=${base}
      .narrow=${narrow}
    ></flow-import>`,
};
