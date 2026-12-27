/** The screens of the panel. A new one is a file here, and a line below. */

import { flowPage } from "./flow.ts";
import { importPage } from "./import.ts";
import { listPage } from "./list.ts";
import type { Page } from "./page.ts";
import { togetherPage } from "./together.ts";

/**
 * All are asked in this order, and the first one that fits is shown. The list always
 * fits, so it is last.
 */
export const PAGES: Page[] = [importPage, togetherPage, flowPage, listPage];
