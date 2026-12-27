/** Asks if the changes may be thrown away, when somebody stops without saving. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";

export const leaving: Card<EditContext> = {
  shows: ({ session }) => session.leaving,
  render: ({ session, leave, text }) => {
    const stay = () => session.set({ leaving: false });
    return html`
      <section class="card" role="alert">
        <p>${text("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${leave}>${text("edit_discard")}</button>
          <button class="main" @click=${stay}>${text("edit_continue")}</button>
        </div>
      </section>
    `;
  },
};
