/** Tells what can be done with more than one node. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";

export const several: Card<EditContext> = {
  shows: ({ selected }) => selected.length > 1,
  render: ({ selected, text }) => html`
    <section class="card">
      <h2>${text("selected", { count: selected.length })}</h2>
      <p class="hint">${text("selected_help")}</p>
    </section>
  `,
};
