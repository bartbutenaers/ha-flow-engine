/** The name, mode and other properties of the flow, and deleting it. */

import { mdiDelete } from "@mdi/js";
import { html, nothing } from "lit";

import type { Card } from "../../cards/card.ts";
import type { Settings } from "../../types.ts";
import "../../ui/flow-frame.ts";
import { icon } from "../../ui/icons.ts";
import type { EditContext } from "../context.ts";
import "../flow-properties.ts";

export const properties: Card<EditContext> = {
  shows: ({ selected }) => !selected.length,
  render(context) {
    const { hass, draft, session, text } = context;
    const changed = ({ detail }: CustomEvent<Settings>) => {
      const alias = String(detail["alias"] ?? draft.flow_id);
      session.change({ ...draft, alias, properties: detail }, "properties");
    };
    return html`
      <flow-frame .heading=${text("properties")} ?narrow=${context.narrow}>
        <flow-properties
          .hass=${hass}
          .properties=${draft.properties}
          @properties=${changed}
        ></flow-properties>
        ${session.deleting ? sure(context) : draft.flow_id ? button(context) : nothing}
      </flow-frame>
    `;
  },
};

const button = ({ session, text }: EditContext) => {
  const ask = () => session.set({ deleting: true });
  return html`
    <button class="plain remove" ?disabled=${session.saving} @click=${ask}>
      ${icon(mdiDelete)} ${text("delete_flow")}
    </button>
  `;
};

const sure = ({ flow, session, remove, text }: EditContext) => {
  const keep = () => session.set({ deleting: false });
  return html`
    <div role="alert">
      <p>${text("delete_sure", { name: flow.alias })}</p>
      <div class="start">
        <button class="plain" @click=${keep}>${text("cancel")}</button>
        <button class="plain remove" @click=${remove}>
          ${text("delete_yes")}
        </button>
      </div>
    </div>
  `;
};
