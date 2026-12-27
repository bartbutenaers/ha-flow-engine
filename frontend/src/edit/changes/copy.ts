/** Take a copy of nodes, and put it in a flow. That can be another flow. */

import type { Flow, FlowNodes } from "../../types.ts";
import { GRID } from "../../layout/snap.ts";
import { STEP } from "./add.ts";
import { freeId, type Place, type Places, placesOf } from "./common.ts";

/**
 * Copied nodes. Only the connections between them come along, not those to other nodes.
 */
export interface Part {
  nodes: FlowNodes;
  places: Places | null;
}

/**
 * How far a pasted node is from the original. Exactly on top of it, nobody would see
 * that there are two.
 */
const AWAY = 2 * GRID;

export function copyNodes(flow: Flow, ids: string[]): Part {
  const nodes: FlowNodes = {};
  for (const id of ids) {
    const node = flow.nodes[id]!;
    const links = Object.entries(node.links).map(([port, to]) => [
      port,
      to.filter((target) => ids.includes(target)),
    ]);
    nodes[id] = { ...node, links: Object.fromEntries(links) };
  }
  const places = placesOf(flow);
  return {
    nodes,
    places: places && Object.fromEntries(ids.map((id) => [id, places[id]!])),
  };
}

/** Put copied nodes in a flow. Also returns their new ids. */
export function pasteNodes(
  flow: Flow,
  part: Part
): { flow: Flow; ids: string[] } {
  const nodes = { ...flow.nodes };
  const newId = new Map<string, string>();
  for (const id of Object.keys(part.nodes)) {
    // A copy of `lamp_2` is `lamp_3`.
    const free = id in nodes ? freeId(id.replace(/_\d+$/, ""), nodes) : id;
    newId.set(id, free);
    nodes[free] = part.nodes[id]!;
  }
  for (const [id, free] of newId) {
    const links = Object.entries(part.nodes[id]!.links).map(([port, to]) => [
      port,
      to.map((target) => newId.get(target)!),
    ]);
    nodes[free] = { ...part.nodes[id]!, links: Object.fromEntries(links) };
  }
  const layout = flow.layout && {
    ...flow.layout,
    ...placesFor(flow, part, newId),
  };
  return { flow: { ...flow, nodes, layout }, ids: [...newId.values()] };
}

/** The same places, moved until no copy is exactly on top of another node. */
function placesFor(flow: Flow, part: Part, newId: Map<string, string>): Places {
  const taken = new Set(Object.values(placesOf(flow) ?? {}).map(String));
  // Nodes that were copied on a phone have no places. Put them below each other.
  const places = Object.keys(part.nodes).map((id, index): [string, Place] => [
    id,
    part.places?.[id] ?? [0, index * STEP.y],
  ]);
  let away = 0;
  const moved = ([x, y]: Place): Place => [x + away, y + away];
  while (places.some(([, place]) => taken.has(String(moved(place))))) {
    away += AWAY;
  }
  return Object.fromEntries(
    places.map(([id, place]) => [newId.get(id)!, moved(place)])
  );
}
