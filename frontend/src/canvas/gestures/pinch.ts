import type { Gesture, Stage } from "./gesture.ts";

/** Zoom and move with two fingers. */
export const pinch = (stage: Stage): Gesture => ({
  move(to, from, other) {
    if (!other) return;
    const spread = (point: { x: number; y: number }) =>
      Math.hypot(point.x - other.x, point.y - other.y) || 1;
    stage.pan((to.x - from.x) / 2, (to.y - from.y) / 2);
    stage.zoomAt(spread(to) / spread(from), {
      x: (to.x + other.x) / 2,
      y: (to.y + other.y) / 2,
    });
  },
});
