/** Add a node, with the dialogs of Home Assistant or a button of our own. */

import { html, nothing } from "lit";

import type { Card } from "../../cards/card.ts";
import { KINDS } from "../../nodes/index.ts";
import type { Settings } from "../../types.ts";
import { icon } from "../../ui/icons.ts";
import type { EditContext } from "../context.ts";
import { DIALOGS } from "../flow-settings.ts";
import { addNodes } from "../nodes.ts";

export const add: Card<EditContext> = {
  render(context) {
    const { hass, narrow, selected, text } = context;
    // With several chosen nodes nobody knows which one is meant.
    const behind = selected.length === 1 ? selected[0] : undefined;
    const added = (event: CustomEvent<Settings[]>) =>
      addNodes(context, event.detail, behind);
    return html`
      <section class="card add">
        <h2>${text("add_node")}</h2>
        <div class="kinds">
          ${DIALOGS.map(
            (kind) => html`
              <flow-settings
                .hass=${hass}
                .kind=${kind}
                .narrow=${narrow}
                @configs=${added}
              ></flow-settings>
            `
          )}
        </div>
        <div class="start">
          ${KINDS.map(({ add: own, icon: path }) => {
            if (!own) return nothing;
            const click = () => addNodes(context, [own.config], behind);
            return html`
              <button class="plain" @click=${click}>
                ${icon(path)} ${text(own.label)}
              </button>
            `;
          })}
        </div>
      </section>
    `;
  },
};
