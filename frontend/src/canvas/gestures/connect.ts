import type { Port } from "../../types.ts";
import type { Start } from "./gesture.ts";

/** Pull a line from a dot to a node. A click on the dot also works, see `flow-canvas.ts`. */
export const connect: Start = (stage, event) => {
  const dot =
    event.target instanceof Element &&
    event.target.closest<HTMLElement>(".dot[data-port]");
  if (!dot) return undefined;
  const { from, port } = dot.dataset as { from: string; port: Port };
  stage.from = stage.drawing.exits.find(
    (exit) => exit.from === from && exit.port === port
  );
  stage.pointer = undefined;
  const drop = () => {
    stage.from = stage.pointer = undefined;
  };
  return {
    move(to) {
      stage.pointer = stage.inside(to);
    },
    end(at) {
      // Without a drag it was a click on the dot. `flow-canvas.ts` handles that.
      if (stage.pointer) stage.connect(at && stage.nodeUnder(at));
    },
    stop: drop,
  };
};
