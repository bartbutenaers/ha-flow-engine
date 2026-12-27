import { html } from "lit";

import type { Flow } from "../types.ts";
import "./flow-view.ts";
import type { Page } from "./page.ts";
import { PATHS } from "./paths.ts";

/** A flow without an id does not exist yet, `flow-view.ts` starts to edit it at once. */
const NEW_FLOW: Flow = {
  flow_id: "",
  entity_id: "",
  alias: "",
  description: null,
  mode: "single",
  nodes: {},
  layout: null,
  last_run: null,
};

const isNew = (path: string) => path === `/${PATHS.new}`;

/**
 * The page of one flow, also of a new one. The page stays the same when a new flow is
 * saved, so nothing on the screen jumps.
 */
export const flowPage: Page = {
  shows: ({ path, flow }) => isNew(path) || Boolean(flow),
  render: ({ hass, base, narrow, path, flow }) => html`
    <flow-view
      .hass=${hass}
      .flow=${isNew(path) ? NEW_FLOW : flow}
      .base=${base}
      .narrow=${narrow}
    ></flow-view>
  `,
};
