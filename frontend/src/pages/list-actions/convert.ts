import { mdiImport } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { navigate } from "../../ui/navigate.ts";
import { PATHS } from "../paths.ts";
import type { ListContext } from "./context.ts";

export const convert: Action<ListContext> = {
  label: "convert",
  icon: mdiImport,
  run: ({ base }) => navigate(`${base}/${PATHS.import}`),
};
