/** Tells what can be done with more than one node. */

import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import "../../ui/flow-frame.ts";
import type { EditContext } from "../context.ts";

export const several: Card<EditContext> = {
  shows: ({ selected }) => selected.length > 1,
  render: ({ selected, narrow, select, text }) => {
    const close = () => select([]);
    return html`
      <flow-frame
        chosen
        ?narrow=${narrow}
        .heading=${text("selected", { count: selected.length })}
        .close=${text("close")}
        @closed=${close}
      >
        <p class="hint">${text("selected_help")}</p>
      </flow-frame>
    `;
  },
};
