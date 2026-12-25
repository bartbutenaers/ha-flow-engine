/** Why editing did not start. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { ViewContext } from "../context.ts";

export const error: Card<ViewContext> = {
  shows: (context) => Boolean(context.error),
  render: (context) =>
    html`<section class="card error" role="alert">${context.error}</section>`,
};
