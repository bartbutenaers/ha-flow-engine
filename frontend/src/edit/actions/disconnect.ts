import { mdiLinkOff } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { disconnectNodes, isConnected } from "../changes/disconnect.ts";
import type { EditContext } from "../context.ts";

export const disconnect: Action<EditContext> = {
  label: "disconnect_nodes",
  icon: mdiLinkOff,
  shortcuts: ["ctrl+shift+d"],
  enabled: ({ draft, selected }) => isConnected(draft, selected),
  run: ({ session, draft, selected }) =>
    session.change(disconnectNodes(draft, selected)),
};
