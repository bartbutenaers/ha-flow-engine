import { mdiAlignHorizontalRight } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { alignNodes } from "../changes/move.ts";
import type { EditContext } from "../context.ts";

export const alignRight: Action<EditContext> = {
  label: "align_right",
  icon: mdiAlignHorizontalRight,
  shortcuts: ["ctrl+shift+arrowright"],
  hidden: ({ narrow }) => narrow,
  enabled: ({ selected }) => selected.length > 1,
  run: ({ session, draft, selected }) =>
    session.change(alignNodes(draft, selected, "x", Math.max)),
};
