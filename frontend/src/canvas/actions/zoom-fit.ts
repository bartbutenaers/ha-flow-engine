import { mdiFitToScreenOutline } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { CanvasContext } from "./context.ts";

export const zoomFit: Action<CanvasContext> = {
  label: "zoom_fit",
  icon: mdiFitToScreenOutline,
  run: (canvas) => canvas.fitAll(),
};
