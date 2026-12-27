import { mdiSelectGroup } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { navigate } from "../../ui/navigate.ts";
import { togetherPath } from "../paths.ts";
import type { ListContext } from "./context.ts";

/**
 * Show the ticked flows on one drawing. Also works without a tick, because flows can be
 * added there too.
 */
export const openTogether: Action<ListContext> = {
  label: "open_together",
  icon: mdiSelectGroup,
  count: ({ ticked }) => ticked.length,
  run: ({ base, ticked }) => navigate(togetherPath(base, ticked)),
};
