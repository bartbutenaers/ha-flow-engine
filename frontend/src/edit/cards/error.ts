/** What went wrong. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";

const messageOf = ({ session, flow, text }: EditContext) =>
  session.outdated(flow) ? text("edit_changed") : session.error;

export const error: Card<EditContext> = {
  shows: (context) => Boolean(messageOf(context)),
  render: (context) =>
    html`<section class="card error" role="alert">
      ${messageOf(context)}
    </section>`,
};
