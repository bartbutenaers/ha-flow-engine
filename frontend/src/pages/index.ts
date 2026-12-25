/** The screens of the panel. A new one is a file here, and a line below. */

import { flowPage } from "./flow.ts";
import { importPage } from "./import.ts";
import { listPage } from "./list.ts";
import type { Page } from "./page.ts";

/** The first that fits counts, so the list that always fits is last. */
export const PAGES: Page[] = [importPage, flowPage, listPage];
