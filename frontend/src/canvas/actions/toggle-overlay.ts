import type { Action } from "../../actions/action.ts";
import type { Overlay } from "../overlays/overlay.ts";
import type { CanvasContext } from "./context.ts";

/** Show or hide an overlay. */
export const toggleOverlay = ({
  name,
  label,
  icon,
  wide,
}: Overlay): Action<CanvasContext> => ({
  label,
  icon,
  hidden: (canvas) => Boolean(wide) && canvas.narrow,
  pressed: (canvas) => canvas.shown.includes(name),
  run: (canvas) => canvas.toggle(name),
});
