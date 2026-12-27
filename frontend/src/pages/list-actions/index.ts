/** The buttons above the list of flows. A new one is a file here, and a line below. */

import type { Group } from "../../actions/action.ts";
import type { ListContext } from "./context.ts";
import { convert } from "./convert.ts";
import { newFlow } from "./new-flow.ts";
import { openTogether } from "./open-together.ts";
import { reload } from "./reload.ts";

export const LIST_ACTIONS: Group<ListContext>[] = [
  [openTogether],
  [newFlow, convert, reload],
];
