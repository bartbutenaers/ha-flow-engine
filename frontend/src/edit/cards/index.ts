/** What is next to the drawing while editing. A new card is a file here, and a line below. */

import type { Card } from "../../cards/card.ts";
import type { EditContext } from "../context.ts";
import { add } from "./add.ts";
import { busy } from "./busy.ts";
import { connections } from "./connections.ts";
import { error } from "./error.ts";
import { help } from "./help.ts";
import { leaving } from "./leaving.ts";
import { properties } from "./properties.ts";
import { settings } from "./settings.ts";
import { several } from "./several.ts";

export const EDIT_CARDS: Card<EditContext>[] = [
  leaving,
  error,
  busy,
  settings,
  connections,
  several,
  properties,
  add,
  help,
];
