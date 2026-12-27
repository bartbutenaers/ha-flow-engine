import { GRID, snap } from "../../layout/snap.ts";
import type { Start } from "./gesture.ts";
import { pointOf } from "./gesture.ts";

/** Move a node, and the other chosen ones along with it. */
export const moveNodes: Start = (stage, event) => {
  const id = stage.nodeAt(event.target);
  // On a phone the panel always chooses the places itself, so there is nothing to move.
  if (!stage.editing || stage.narrow || stage.from || !id) return undefined;
  const pressed = pointOf(event);
  const ids = stage.selected.includes(id) ? stage.selected : [id];
  const placeOf = (key: string) => {
    const { nodes, origin } = stage.drawing;
    const { x, y } = nodes.get(key)!;
    return { x: x - origin.x, y: y - origin.y };
  };
  const start = new Map(ids.map((key) => [key, placeOf(key)]));
  return {
    move(to) {
      const { zoom } = stage.view;
      const { x, y } = start.get(id)!;
      // Without the grid still whole numbers, to keep flows.yaml easy to read.
      const step = stage.snapping ? GRID : 1;
      // Only this one snaps. The others stay as far from it as they were.
      const by = {
        x: snap(x + (to.x - pressed.x) / zoom, step) - x,
        y: snap(y + (to.y - pressed.y) / zoom, step) - y,
      };
      const now = placeOf(id);
      if (now.x === x + by.x && now.y === y + by.y) return;
      const places = ids.map((key) => {
        const place = start.get(key)!;
        return [key, [place.x + by.x, place.y + by.y]];
      });
      stage.tell("nodes-moved", Object.fromEntries(places));
    },
  };
};
