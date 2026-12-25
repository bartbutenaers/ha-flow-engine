import { mdiGraphOutline } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { EditContext } from "../context.ts";

export const arrange: Action<EditContext> = {
  label: "arrange",
  icon: mdiGraphOutline,
  hidden: ({ narrow }) => narrow,
  enabled: ({ draft }) => Object.keys(draft.nodes).length > 0,
  run: (context) => context.arrange(),
};
