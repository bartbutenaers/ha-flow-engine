/** Take nodes out of a flow, with everything that leads to them. */

import type { Flow } from "../../types.ts";
import { withoutTargets } from "./disconnect.ts";

export function removeNodes(flow: Flow, ids: string[]): Flow {
  const left = <Value>(items: Record<string, Value>) =>
    Object.fromEntries(
      Object.entries(items).filter(([id]) => !ids.includes(id))
    );
  return {
    ...flow,
    nodes: withoutTargets(left(flow.nodes), ids),
    layout: flow.layout && left(flow.layout),
  };
}
