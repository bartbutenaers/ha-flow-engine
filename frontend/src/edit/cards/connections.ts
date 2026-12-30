/**
 * Shows where the chosen node leads to. Every connection has a button to remove it, for
 * who cannot or does not want to click on a wire.
 */

import { mdiClose, mdiDelete } from "@mdi/js";
import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import { nodeTitle } from "../../explain.ts";
import { portsOf, portText } from "../../nodes/index.ts";
import type { Connection } from "../../types.ts";
import { icon } from "../../ui/icons.ts";
import { setLink } from "../changes/link.ts";
import { removeNodes } from "../changes/remove.ts";
import type { EditContext } from "../context.ts";

export const connections: Card<EditContext> = {
  node: true,
  shows: ({ selected }) => selected.length === 1,
  render(context) {
    const { draft, session, selected, text } = context;
    const id = selected[0]!;
    const node = draft.nodes[id]!;
    const all = portsOf(node).flatMap((port) =>
      (node.links[port] ?? []).map((to): Connection => ({ from: id, port, to }))
    );
    const removeNode = () => session.change(removeNodes(draft, [id]));
    return html`
      <section class="card">
        <h2>${nodeTitle(id, node)}</h2>
        <h3>${text("connections")}</h3>
        ${
          all.length
            ? all.map((link) => row(context, link))
            : html`<p class="hint">${text("connections_none")}</p>`
        }
        <button class="plain remove" @click=${removeNode}>
          ${icon(mdiDelete)} ${text("remove_node")}
        </button>
      </section>
    `;
  },
};

function row({ draft, session, text }: EditContext, link: Connection) {
  const name = nodeTitle(link.to, draft.nodes[link.to]!);
  const remove = text("disconnect", { name });
  const unlink = () => session.change(setLink(draft, link, false));
  return html`
    <div class="connection">
      <span class="hint"
        >${text(portText(draft.nodes[link.from]!, link.port))}</span
      >
      <span>${name}</span>
      <button
        class="round"
        title=${remove}
        aria-label=${remove}
        @click=${unlink}
      >
        ${icon(mdiClose)}
      </button>
    </div>
  `;
}
