import { mdiContentCopy } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { copyNodes } from "../changes/copy.ts";
import { clipboard } from "../clipboard.ts";
import type { EditContext } from "../context.ts";

export const copy: Action<EditContext> = {
  label: "copy",
  icon: mdiContentCopy,
  shortcuts: ["ctrl+c"],
  enabled: ({ selected }) => selected.length > 0,
  run({ session, draft, selected }) {
    clipboard.part = copyNodes(draft, selected);
    // Nothing changed in the flow, but now there is something to paste.
    session.set({});
  },
};
