import { mdiPencil } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { ViewContext } from "../context.ts";

export const edit: Action<ViewContext> = {
  label: "edit",
  icon: mdiPencil,
  run: (context) => context.edit(),
};
