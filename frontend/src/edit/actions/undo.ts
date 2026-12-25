import { mdiUndo } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { EditContext } from "../context.ts";

export const undo: Action<EditContext> = {
  label: "undo",
  icon: mdiUndo,
  shortcuts: ["ctrl+z"],
  enabled: ({ session }) => session.canUndo,
  run: ({ session }) => session.undo(),
};
