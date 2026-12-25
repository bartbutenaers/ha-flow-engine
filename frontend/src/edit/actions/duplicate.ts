import { mdiContentDuplicate } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { copyNodes, pasteNodes } from "../changes/copy.ts";
import type { EditContext } from "../context.ts";

export const duplicate: Action<EditContext> = {
  label: "duplicate",
  icon: mdiContentDuplicate,
  shortcuts: ["ctrl+d"],
  enabled: ({ selected }) => selected.length > 0,
  run({ session, draft, selected, select }) {
    const { flow, ids } = pasteNodes(draft, copyNodes(draft, selected));
    session.change(flow);
    select(ids);
  },
};
