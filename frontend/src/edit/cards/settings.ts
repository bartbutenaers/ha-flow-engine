/** The settings of the chosen node. */

import { html } from "lit";
import { keyed } from "lit/directives/keyed.js";

import type { Card } from "../../cards/card.ts";
import { kindOf } from "../../nodes/index.ts";
import type { Settings } from "../../types.ts";
import type { EditContext } from "../context.ts";
import "../flow-fields.ts";
import "../flow-settings.ts";
import { setNode } from "../nodes.ts";
import { subtitleOf, titleOf } from "../title.ts";

export const settings: Card<EditContext> = {
  shows: ({ selected }) => selected.length === 1,
  render(context) {
    const id = context.selected[0]!;
    // Every node gets an editor of its own, or it would show the one before.
    return keyed(id, editorOf(context, id));
  },
};

function editorOf(context: EditContext, id: string) {
  const { hass, narrow, draft } = context;
  const node = draft.nodes[id]!;
  const { editor } = kindOf(node);
  const change = (event: CustomEvent<Settings[]>) =>
    setNode(context, id, event.detail);
  if (typeof editor === "function") {
    return html`
      <section class="card">
        <h2 class="heading">${titleOf(hass, node)}</h2>
        <p class="hint subheading">${subtitleOf(hass, node)}</p>
        <flow-fields
          .hass=${hass}
          .config=${node.config}
          .fields=${editor(node.config)}
          @configs=${change}
        ></flow-fields>
      </section>
    `;
  }
  return html`
    <flow-settings
      .hass=${hass}
      .kind=${editor}
      .config=${node.config}
      .narrow=${narrow}
      .heading=${titleOf(hass, node)}
      .subheading=${subtitleOf(hass, node)}
      @configs=${change}
    ></flow-settings>
  `;
}
