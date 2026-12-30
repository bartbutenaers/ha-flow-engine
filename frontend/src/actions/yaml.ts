import { mdiCodeBraces } from "@mdi/js";

import type { Action } from "./action.ts";

/** Show the flow as text. The same button while looking at a flow and while editing. */
export const yaml: Action<{ yaml(): void }> = {
  label: "yaml",
  icon: mdiCodeBraces,
  run: (context) => context.yaml(),
};
