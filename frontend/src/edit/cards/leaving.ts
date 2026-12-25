/** Asks if the changes can go. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";

export const leaving: Card<EditContext> = {
  shows: ({ session }) => session.leaving,
  render: ({ session, leave, text }) => html`
    <section class="card" role="alert">
      <p>${text("edit_leave")}</p>
      <div class="start">
        <button class="plain" @click=${leave}>${text("edit_discard")}</button>
        <button class="main" @click=${() => session.set({ leaving: false })}>
          ${text("edit_continue")}
        </button>
      </div>
    </section>
  `,
};
