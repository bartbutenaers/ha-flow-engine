import { mdiMinus } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { CanvasContext } from "./context.ts";

export const zoomOut: Action<CanvasContext> = {
  label: "zoom_out",
  icon: mdiMinus,
  run: (canvas) => canvas.zoomMiddle(0.8),
};
