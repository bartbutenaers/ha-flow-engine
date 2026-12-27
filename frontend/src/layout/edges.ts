/** Finds the connections of a flow, and works out which node comes after which. */

import { kindOf } from "../nodes/index.ts";
import type { FlowNodes, Port } from "../types.ts";

export interface Edge {
  from: string;
  port: Port;
  to: string;
  /** It goes back to an earlier node, so it closes a loop. See `markLoops`. */
  back: boolean;
  /**
   * The ids of the small nodes that keep room for this wire, on every layer that it
   * skips. See `arrange.ts`.
   */
  via: string[];
}

const PORTS: Port[] = ["next", "then", "else", "on_error"];

export function edgesOf(nodes: FlowNodes): Edge[] {
  const edges: Edge[] = [];
  for (const [from, node] of Object.entries(nodes)) {
    for (const port of PORTS) {
      for (const to of node.links[port] ?? []) {
        if (nodes[to]) edges.push({ from, port, to, back: false, via: [] });
      }
    }
  }
  return edges;
}

/**
 * Mark the connections that go back to an earlier node, and return the order of the
 * nodes.
 *
 * In a loop every node comes after every other one, so there would be no first layer.
 * Without the marked connections there is.
 */
export function markLoops(nodes: FlowNodes, edges: Edge[]): string[] {
  const out = new Map<string, Edge[]>();
  for (const edge of edges) {
    out.set(edge.from, [...(out.get(edge.from) ?? []), edge]);
  }
  const state = new Map<string, "open" | "closed">();
  const order: string[] = [];
  const ids = Object.keys(nodes);
  // Begin at the triggers. After that come nodes that nothing leads to, because people
  // make those while they are editing.
  const starts = [
    ...ids.filter((id) => kindOf(nodes[id]!).starts),
    ...ids.filter((id) => !edges.some((edge) => edge.to === id)),
    ...ids,
  ];
  for (const start of starts) {
    if (state.has(start)) continue;
    state.set(start, "open");
    order.push(start);
    const stack = [{ id: start, index: 0 }];
    while (stack.length) {
      const top = stack[stack.length - 1]!;
      const edge = out.get(top.id)?.[top.index++];
      if (!edge) {
        state.set(top.id, "closed");
        stack.pop();
      } else if (state.get(edge.to) === "open") {
        edge.back = true;
      } else if (!state.has(edge.to)) {
        state.set(edge.to, "open");
        order.push(edge.to);
        stack.push({ id: edge.to, index: 0 });
      }
    }
  }
  return order;
}

/**
 * The layer of every node: one further than the last node that leads to it. So the flow
 * always goes forward.
 */
export function layersOf(order: string[], edges: Edge[]): Map<string, number> {
  const layers = new Map(order.map((id) => [id, 0]));
  const forward = edges.filter((edge) => !edge.back);
  for (let changed = true; changed;) {
    changed = false;
    for (const { from, to } of forward) {
      const wanted = layers.get(from)! + 1;
      if (layers.get(to)! < wanted) {
        layers.set(to, wanted);
        changed = true;
      }
    }
  }
  return layers;
}
