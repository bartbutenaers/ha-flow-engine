import type { Connection, Flow } from "../../types.ts";

/** Add or remove a connection. */
export function setLink(
  flow: Flow,
  { from, port, to }: Connection,
  add: boolean
): Flow {
  const node = flow.nodes[from]!;
  const others = (node.links[port] ?? []).filter((id) => id !== to);
  const links = { ...node.links, [port]: add ? [...others, to] : others };
  return { ...flow, nodes: { ...flow.nodes, [from]: { ...node, links } } };
}
