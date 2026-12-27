import {
  mdiCancel,
  mdiCheckCircleOutline,
  mdiToggleSwitchOutline,
} from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { changeNode } from "../changes/settings.ts";
import type { EditContext } from "../context.ts";

/**
 * If the chosen nodes are all enabled, all disabled, or some of each. The button says
 * what it is going to do, so it needs to know.
 */
function stateOf({ draft, selected }: EditContext): "on" | "off" | "both" {
  const on = selected.filter((id) => draft.nodes[id]!.enabled).length;
  return on === selected.length ? "on" : on ? "both" : "off";
}

export const toggleEnabled: Action<EditContext> = {
  label: (context) =>
    (({ on: "disable", off: "enable", both: "toggle" }) as const)[
      stateOf(context)
    ],
  icon: (context) =>
    ({
      on: mdiCancel,
      off: mdiCheckCircleOutline,
      both: mdiToggleSwitchOutline,
    })[stateOf(context)],
  shortcuts: ["ctrl+e"],
  enabled: ({ selected }) => selected.length > 0,
  run({ session, draft, selected }) {
    let flow = draft;
    for (const id of selected) {
      const { enabled: _, ...config } = flow.nodes[id]!.config;
      flow = changeNode(
        flow,
        id,
        flow.nodes[id]!.enabled ? { ...config, enabled: false } : config
      );
    }
    session.change(flow);
  },
};
