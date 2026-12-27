/** Warns that the flow is running now, and that saving will stop that run. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";

export const busy: Card<EditContext> = {
  shows: ({ session, running }) => session.rebuilt && running,
  render: ({ text }) =>
    html`<section class="card" role="status">${text("edit_busy")}</section>`,
};
