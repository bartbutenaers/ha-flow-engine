import { mdiDelete } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { removeNodes } from "../changes/remove.ts";
import type { EditContext } from "../context.ts";

export const remove: Action<EditContext> = {
  label: "remove_node",
  icon: mdiDelete,
  shortcuts: ["delete", "backspace"],
  danger: true,
  enabled: ({ selected }) => selected.length > 0,
  run: ({ session, draft, selected }) =>
    session.change(removeNodes(draft, selected)),
};
