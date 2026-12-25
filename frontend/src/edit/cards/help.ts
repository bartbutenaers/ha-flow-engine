import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";

export const help: Card<EditContext> = {
  render: ({ narrow, text }) => html`
    <section class="card">
      <p class="hint">${text(narrow ? "edit_help_phone" : "edit_help")}</p>
    </section>
  `,
};
