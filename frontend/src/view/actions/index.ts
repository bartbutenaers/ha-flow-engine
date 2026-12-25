/** The buttons while looking at a flow. A new one is a file here, and a line below. */

import type { Group } from "../../actions/action.ts";
import type { ViewContext } from "../context.ts";
import { edit } from "./edit.ts";

export const VIEW_ACTIONS: Group<ViewContext>[] = [[edit]];
