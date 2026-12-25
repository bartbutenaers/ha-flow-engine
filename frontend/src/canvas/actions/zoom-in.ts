import { mdiPlus } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import type { ZoomContext } from "./context.ts";

export const zoomIn: Action<ZoomContext> = {
  label: "zoom_in",
  icon: mdiPlus,
  run: (canvas) => canvas.zoomMiddle(1.25),
};
