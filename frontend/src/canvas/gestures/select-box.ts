import { NODE } from "../viewport.ts";
import { type Box, pointOf, type Start } from "./gesture.ts";

/** Draw a box with Shift, to choose every node that it touches. */
export const selectBox: Start = (stage, event) => {
  if (!stage.editing || !event.shiftKey || stage.nodeAt(event.target)) {
    return undefined;
  }
  const from = stage.inside(pointOf(event));
  const drop = () => {
    stage.box = undefined;
  };
  return {
    move(to) {
      stage.box = { from, to: stage.inside(to) };
    },
    end(at) {
      const { box } = stage;
      drop();
      if (at && box) {
        stage.tell("node-selected", touched(stage.drawing.nodes, box));
      }
    },
    stop: drop,
  };
};

function touched(
  nodes: Map<string, { x: number; y: number }>,
  { from, to }: Box
): string[] {
  const overlaps = (at: number, size: number, a: number, b: number) =>
    at < Math.max(a, b) && at + size > Math.min(a, b);
  return [...nodes]
    .filter(
      ([, { x, y }]) =>
        overlaps(x, NODE.width, from.x, to.x) &&
        overlaps(y, NODE.height, from.y, to.y)
    )
    .map(([id]) => id);
}
