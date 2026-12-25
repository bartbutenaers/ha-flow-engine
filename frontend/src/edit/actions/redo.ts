import { mdiRedo } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { EditContext } from "../context.ts";

export const redo: Action<EditContext> = {
  label: "redo",
  icon: mdiRedo,
  shortcuts: ["ctrl+shift+z", "ctrl+y"],
  enabled: ({ session }) => session.canRedo,
  run: ({ session }) => session.redo(),
};
