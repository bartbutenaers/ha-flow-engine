/** Put nodes in another place. */

import type { Flow } from "../../types.ts";
import { type Place, type Places, placesOf } from "./common.ts";

export const moveNodes = (flow: Flow, places: Places): Flow => ({
  ...flow,
  layout: { ...flow.layout, ...places },
});

/** Give nodes the same place in one direction: the lowest or the highest that one has. */
export function alignNodes(
  flow: Flow,
  ids: string[],
  axis: "x" | "y",
  pick: (...values: number[]) => number,
): Flow {
  const places = placesOf(flow);
  if (!places) return flow;
  const index = axis === "x" ? 0 : 1;
  const line = pick(...ids.map((id) => places[id]![index]));
  const moved = ids.map((id): [string, Place] => {
    const [x, y] = places[id]!;
    return [id, axis === "x" ? [line, y] : [x, line]];
  });
  return moveNodes(flow, Object.fromEntries(moved));
}
