/** What is next to the drawing. A new card is a file here, and a line below. */

import type { Card } from "../../cards/card.ts";
import type { ViewContext } from "../context.ts";
import { details } from "./details.ts";
import { error } from "./error.ts";
import { runs } from "./runs.ts";

export const VIEW_CARDS: Card<ViewContext>[] = [error, details, runs];
