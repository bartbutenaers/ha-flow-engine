import { mdiSelectAll } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { EditContext } from "../context.ts";

export const selectAll: Action<EditContext> = {
  label: "select_all",
  icon: mdiSelectAll,
  shortcuts: ["ctrl+a"],
  enabled: ({ draft }) => Object.keys(draft.nodes).length > 0,
  run: ({ draft, select }) => select(Object.keys(draft.nodes)),
};
