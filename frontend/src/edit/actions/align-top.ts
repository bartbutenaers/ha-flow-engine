import { mdiAlignVerticalTop } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { alignNodes } from "../changes/move.ts";
import type { EditContext } from "../context.ts";

export const alignTop: Action<EditContext> = {
  label: "align_top",
  icon: mdiAlignVerticalTop,
  shortcuts: ["ctrl+shift+arrowup"],
  hidden: ({ narrow }) => narrow,
  enabled: ({ selected }) => selected.length > 1,
  run: ({ session, draft, selected }) =>
    session.change(alignNodes(draft, selected, "y", Math.min)),
};
