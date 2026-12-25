import { html } from "lit";

import type { Card } from "../../cards/card.ts";
import type { Run } from "../../types.ts";
import type { ViewContext } from "../context.ts";
import "../flow-runs.ts";

/** Start the flow, and its last runs. */
export const runs: Card<ViewContext> = {
  render: (context) => {
    const choose = (event: CustomEvent<Run>) =>
      context.runs.choose(event.detail);
    const started = () => context.runs.chooseLatest();
    return html`
      <flow-runs
        .hass=${context.hass}
        .flow=${context.flow}
        .runs=${context.runs.all}
        .chosen=${context.runs.chosen}
        .picked=${context.node !== undefined}
        @run-chosen=${choose}
        @started=${started}
      ></flow-runs>
    `;
  },
};
