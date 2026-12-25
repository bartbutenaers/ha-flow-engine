import type { Start } from "./gesture.ts";

/** Move the whole drawing. */
export const pan: Start = (stage) => ({
  move: (to, from) => stage.pan(to.x - from.x, to.y - from.y),
});
