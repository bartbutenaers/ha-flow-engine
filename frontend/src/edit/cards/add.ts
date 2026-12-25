/** Add a node, with the dialogs of Home Assistant or a button of our own. */

import { html, nothing } from "lit";

import type { Card } from "../../cards/card.ts";
import { KINDS } from "../../nodes/index.ts";
import type { Settings } from "../../types.ts";
import { icon } from "../../ui/icons.ts";
import type { EditContext } from "../context.ts";
import "../flow-settings.ts";
import { DIALOGS } from "../flow-settings.ts";
import { addNodes } from "../nodes.ts";

export const add: Card<EditContext> = {
  render(context) {
    const { hass, narrow, selected, text } = context;
    // With several chosen nodes nobody knows which one is meant.
    const behind = selected.length === 1 ? selected[0] : undefined;
    return html`
      <section class="card add">
        <h2>${text("add_node")}</h2>
        <div class="kinds">${DIALOGS.map(
          (kind) => html`
            <flow-settings .hass=${hass} .kind=${kind} .narrow=${narrow}
              @configs=${(event: CustomEvent<Settings[]>) =>
                addNodes(context, event.detail, behind)}></flow-settings>
          `,
        )}</div>
        <div class="start">
          ${KINDS.map((kind) =>
            kind.add
              ? html`
                  <button class="plain" @click=${() => addNodes(context, [kind.add!.config], behind)}>
                    ${icon(kind.icon)} ${text(kind.add.label)}
                  </button>
                `
              : nothing,
          )}
        </div>
      </section>
    `;
  },
};
