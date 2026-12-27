/** Take connections away from nodes, on both sides. */

import type { Flow, FlowNodes } from "../../types.ts";

/** Remove every connection that leads to one of these nodes. */
export function withoutTargets(nodes: FlowNodes, ids: string[]): FlowNodes {
  return Object.fromEntries(
    Object.entries(nodes).map(([id, node]) => {
      // Return the same object when nothing changed. By comparing objects, the panel
      // sees which nodes are different.
      if (
        !Object.values(node.links).some((to) => to.some((x) => ids.includes(x)))
      ) {
        return [id, node];
      }
      const links = Object.entries(node.links).map(([port, to]) => [
        port,
        to.filter((x) => !ids.includes(x)),
      ]);
      return [id, { ...node, links: Object.fromEntries(links) }];
    })
  );
}

export const isConnected = (flow: Flow, ids: string[]): boolean =>
  Object.entries(flow.nodes).some(([id, node]) =>
    Object.values(node.links).some((to) =>
      ids.includes(id) ? to.length > 0 : to.some((x) => ids.includes(x))
    )
  );

export function disconnectNodes(flow: Flow, ids: string[]): Flow {
  const nodes = withoutTargets(flow.nodes, ids);
  for (const id of ids) nodes[id] = { ...nodes[id]!, links: {} };
  return { ...flow, nodes };
}
