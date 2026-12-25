/** The buttons on the drawing. A new one is a file here, and a line below. */

import type { Group } from "../../actions/action.ts";
import type { ZoomContext } from "./context.ts";
import { zoomFit } from "./zoom-fit.ts";
import { zoomIn } from "./zoom-in.ts";
import { zoomOut } from "./zoom-out.ts";

export const CANVAS_ACTIONS: Group<ZoomContext>[] = [[zoomIn, zoomOut, zoomFit]];
