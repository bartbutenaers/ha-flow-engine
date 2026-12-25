import { mdiAlignHorizontalLeft } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { alignNodes } from "../changes/move.ts";
import type { EditContext } from "../context.ts";

export const alignLeft: Action<EditContext> = {
  label: "align_left",
  icon: mdiAlignHorizontalLeft,
  shortcuts: ["ctrl+shift+arrowleft"],
  hidden: ({ narrow }) => narrow,
  enabled: ({ selected }) => selected.length > 1,
  run: ({ session, draft, selected }) =>
    session.change(alignNodes(draft, selected, "x", Math.min)),
};
