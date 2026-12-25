import { html } from "lit";

import "./flow-list.ts";
import type { Page } from "./page.ts";

/** All flows. Also when the flow in the address is not there. */
export const listPage: Page = {
  shows: () => true,
  render: ({ hass, data, error, base, narrow, searching, gone }) => html`
    <flow-list
      .hass=${hass}
      .data=${data}
      .error=${error}
      .base=${base}
      .narrow=${narrow}
      .searching=${searching}
      .gone=${gone}
    ></flow-list>
  `,
};
