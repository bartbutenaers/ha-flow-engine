import { html } from "lit";

import "./flow-together.ts";
import type { Page } from "./page.ts";
import { idsIn } from "./paths.ts";

/** Several flows on one drawing. Which ones is in the address. */
export const togetherPage: Page = {
  shows: ({ path, data }) => Boolean(data && idsIn(path)),
  render: ({ hass, base, narrow, path, data }) => html`
    <flow-together
      .hass=${hass}
      .base=${base}
      .narrow=${narrow}
      .flows=${data!.flows}
      .path=${path}
    ></flow-together>
  `,
};
