import { mdiAlignVerticalBottom } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { alignNodes } from "../changes/move.ts";
import type { EditContext } from "../context.ts";

export const alignBottom: Action<EditContext> = {
  label: "align_bottom",
  icon: mdiAlignVerticalBottom,
  shortcuts: ["ctrl+shift+arrowdown"],
  hidden: ({ narrow }) => narrow,
  enabled: ({ selected }) => selected.length > 1,
  run: ({ session, draft, selected }) =>
    session.change(alignNodes(draft, selected, "y", Math.max)),
};
