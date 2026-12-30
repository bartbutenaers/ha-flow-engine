import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { ViewContext } from "../context.ts";
import "../flow-details.ts";

/** What happened at the chosen node. */
export const details: Card<ViewContext> = {
  node: true,
  shows: ({ node }) => node !== undefined,
  render: ({ hass, flow, runs, node }) => html`
    <flow-details
      .hass=${hass}
      .nodeId=${node}
      .node=${flow.nodes[node!]}
      .run=${runs.chosen}
    >
    </flow-details>
  `,
};
