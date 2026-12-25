import { mdiPlus } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { navigate } from "../../ui/navigate.ts";
import { PATHS } from "../paths.ts";
import type { ListContext } from "./context.ts";

export const newFlow: Action<ListContext> = {
  label: "new_flow",
  icon: mdiPlus,
  run: ({ base }) => navigate(`${base}/${PATHS.new}`),
};
