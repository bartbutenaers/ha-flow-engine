/** The buttons while looking at a flow. A new one is a file here, and a line below. */

import type { Group } from "../../actions/action.ts";
import { yaml } from "../../actions/yaml.ts";
import type { ViewContext } from "../context.ts";
import { edit } from "./edit.ts";
import { together } from "./together.ts";

export const VIEW_ACTIONS: Group<ViewContext>[] = [[yaml, together, edit]];
