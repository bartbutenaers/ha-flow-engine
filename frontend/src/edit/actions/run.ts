import { mdiPlay } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { nodeTitle } from "../../explain.ts";
import { errorText } from "../../format.ts";
import { kindOf } from "../../nodes/index.ts";
import { debug } from "../../ui/debug.ts";
import type { EditContext } from "../context.ts";

/** Do the chosen actions now, to try them. Not the flow itself. */
export const run: Action<EditContext> = {
  label: "run_nodes",
  icon: mdiPlay,
  shortcuts: ["ctrl+enter"],
  enabled: ({ draft, selected }) =>
    selected.length > 0 &&
    selected.every((id) => kindOf(draft.nodes[id]!).runs),

  async run({ hass, session, draft, selected, notify, text }) {
    const sequence = selected.map((id) => {
      // Somebody who asks for it also wants a disabled one to run.
      const { enabled: _, ...config } = draft.nodes[id]!.config;
      return config;
    });
    const name = selected
      .map((id) => nodeTitle(id, draft.nodes[id]!))
      .join(", ");
    session.set({ error: undefined });
    try {
      await hass.callWS({ type: "execute_script", sequence });
      notify(text("run_nodes_done", { name }));
    } catch (err) {
      debug("the nodes failed", err);
      session.set({
        error: text("run_nodes_failed", { name, error: errorText(err, hass) }),
      });
    }
  },
};
