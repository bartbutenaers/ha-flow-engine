import { mdiMagnet } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { CanvasContext } from "./context.ts";

/** Let moved nodes snap to the grid, also when the grid itself is hidden. */
export const toggleSnap: Action<CanvasContext> = {
  label: "snap",
  icon: mdiMagnet,
  pressed: (canvas) => canvas.snapping,
  // Only there can nodes be moved.
  hidden: (canvas) => canvas.narrow || !canvas.editing,
  run: (canvas) => canvas.toggleSnap(),
};
