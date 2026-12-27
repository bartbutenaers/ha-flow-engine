import { mdiSelectGroup } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { ViewContext } from "../context.ts";

/** Look at this flow next to others that have to do with it. */
export const together: Action<ViewContext> = {
  label: "add_other",
  icon: mdiSelectGroup,
  run: (context) => context.together(),
};
