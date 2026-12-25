/** The buttons on the drawing. A new one is a file here, and a line below. */

import type { Group } from "../../actions/action.ts";
import { OVERLAYS } from "../overlays/index.ts";
import type { CanvasContext } from "./context.ts";
import { toggleOverlay } from "./toggle-overlay.ts";
import { toggleSnap } from "./toggle-snap.ts";
import { zoomFit } from "./zoom-fit.ts";
import { zoomIn } from "./zoom-in.ts";
import { zoomOut } from "./zoom-out.ts";

export const CANVAS_ACTIONS: Group<CanvasContext>[] = [
  [zoomIn, zoomOut, zoomFit],
  [toggleSnap, ...OVERLAYS.map(toggleOverlay)],
];
