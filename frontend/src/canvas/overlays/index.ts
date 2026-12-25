/** What can be shown on the drawing. A new overlay is a file here, and a line below. */

import { grid } from "./grid.ts";
import { minimap } from "./minimap.ts";
import type { Overlay } from "./overlay.ts";

export const OVERLAYS: Overlay[] = [grid, minimap];
