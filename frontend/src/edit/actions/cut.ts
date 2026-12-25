import { mdiContentCut } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { copyNodes } from "../changes/copy.ts";
import { removeNodes } from "../changes/remove.ts";
import { clipboard } from "../clipboard.ts";
import type { EditContext } from "../context.ts";

export const cut: Action<EditContext> = {
  label: "cut",
  icon: mdiContentCut,
  shortcuts: ["ctrl+x"],
  enabled: ({ selected }) => selected.length > 0,
  run({ session, draft, selected }) {
    clipboard.part = copyNodes(draft, selected);
    session.change(removeNodes(draft, selected));
  },
};
