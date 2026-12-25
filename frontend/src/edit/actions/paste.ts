import { mdiContentPaste } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { pasteNodes } from "../changes/copy.ts";
import { clipboard } from "../clipboard.ts";
import type { EditContext } from "../context.ts";

export const paste: Action<EditContext> = {
  label: "paste",
  icon: mdiContentPaste,
  shortcuts: ["ctrl+v"],
  count: () => clipboard.size,
  enabled: () => clipboard.size > 0,
  run({ session, draft, select }) {
    const { flow, ids } = pasteNodes(draft, clipboard.part!);
    session.change(flow);
    select(ids);
  },
};
