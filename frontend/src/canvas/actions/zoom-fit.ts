import { mdiFitToScreenOutline } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { ZoomContext } from "./context.ts";

export const zoomFit: Action<ZoomContext> = {
  label: "zoom_fit",
  icon: mdiFitToScreenOutline,
  run: (canvas) => canvas.fitAll(),
};
