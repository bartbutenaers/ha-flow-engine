/** Give a node other settings. */

import { portsOf } from "../../nodes/index.ts";
import type { Flow, Settings } from "../../types.ts";
import { asNode } from "./common.ts";

export function changeNode(flow: Flow, id: string, config: Settings): Flow {
  const node = asNode(config, {});
  // The new settings can allow fewer connections. Without a timeout, for example, a
  // wait has no `else` anymore, so that one is removed.
  for (const port of portsOf(node)) {
    const targets = flow.nodes[id]!.links[port];
    if (targets) node.links[port] = targets;
  }
  return { ...flow, nodes: { ...flow.nodes, [id]: node } };
}
