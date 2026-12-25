import { mdiRefresh } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { ListContext } from "./context.ts";

export const reload: Action<ListContext> = {
  label: "reload",
  icon: mdiRefresh,
  run: ({ hass }) => void hass.callService("flow", "reload"),
};
