import { mdiMinus } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { ZoomContext } from "./context.ts";

export const zoomOut: Action<ZoomContext> = {
  label: "zoom_out",
  icon: mdiMinus,
  run: (canvas) => canvas.zoomMiddle(0.8),
};
