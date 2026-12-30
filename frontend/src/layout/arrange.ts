/**
 * Chooses a place for every node. For a flow without saved places, on a phone, and for
 * the button to arrange the nodes.
 */

import type { FlowNodes } from "../types.ts";
import { type Edge, layersOf, markLoops } from "./edges.ts";
import { SIDE } from "./sides.ts";
import { straighten } from "./straighten.ts";

export interface Item {
  id: string;
  layer: number;
  cross: number;
  size: number;
}

/** Two items in layers next to each other, with a wire between them. */
export interface Neighbor {
  from: Item;
  to: Item;
  /** How far below `from` the other one wants to be, such as for the no of a condition. */
  shift: number;
}

const LANE_SIZE = 12;
const SWEEPS = 8;

const mean = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/**
 * Put the nodes of one layer as close as possible to where they want to be, without
 * overlap.
 */
function settle(layer: Item[], wanted: number[], gap: number): void {
  let edge = -Infinity;
  const placed = layer.map((item, index) => {
    const cross = Math.max(wanted[index]!, edge + item.size / 2);
    edge = cross + item.size / 2 + gap;
    return cross;
  });
  const shift = mean(placed.map((cross, index) => wanted[index]! - cross));
  layer.forEach((item, index) => {
    item.cross = placed[index]! + shift;
  });
}

/**
 * Finds the wires that should be straight: `ahead` is the only way on from a node, and
 * `single` the only way to a node. An error does not count, because that goes down.
 */
function followers(edges: Edge[]) {
  const usual = edges.filter(({ port, back }) => !back && port !== "on_error");
  const alone = (side: "from" | "to") => {
    const count = new Map<string, number>();
    for (const edge of usual) {
      count.set(edge[side], (count.get(edge[side]) ?? 0) + 1);
    }
    return new Set(usual.filter((edge) => count.get(edge[side]) === 1));
  };
  return { ahead: alone("from"), single: alone("to") };
}

export function arrange(
  nodes: FlowNodes,
  edges: Edge[],
  nodeSize: number,
  gap: number
): Map<string, Item> {
  const order = markLoops(nodes, edges);
  const layerOf = layersOf(order, edges);
  const items = new Map<string, Item>();
  const layers: Item[][] = [];
  const add = (id: string, layer: number, size: number) => {
    const item = { id, layer, cross: 0, size };
    items.set(id, item);
    (layers[layer] ??= []).push(item);
  };
  for (const id of order) add(id, layerOf.get(id)!, nodeSize);

  // A connection can skip layers. On each of those it is treated as a small node, so
  // that other nodes leave room for the wire.
  const neighbors: Neighbor[] = [];
  const link = (from: string, to: string, pull: number) =>
    neighbors.push({
      from: items.get(from)!,
      to: items.get(to)!,
      shift: pull * (nodeSize / 2),
    });
  const { ahead, single } = followers(edges);
  edges.forEach((edge, index) => {
    if (edge.back) return;
    let previous = edge.from;
    // Nodes behind an error go to the bottom. The dot for errors is there too, so wires
    // cross less.
    // With only one way on there is nothing to choose, so that one goes straight.
    const pull = ahead.has(edge)
      ? 0
      : Math.sign(SIDE[edge.port]) * (edge.port === "on_error" ? 2 : 1);
    for (
      let layer = layerOf.get(edge.from)! + 1;
      layer < layerOf.get(edge.to)!;
      layer++
    ) {
      const id = `#${index}.${layer}`;
      add(id, layer, LANE_SIZE);
      edge.via.push(id);
      link(previous, id, pull);
      previous = id;
    }
    link(previous, edge.to, pull);
  });

  const sources = new Map<Item, [Item, number][]>();
  const targets = new Map<Item, [Item, number][]>();
  for (const { from, to, shift } of neighbors) {
    targets.set(from, [...(targets.get(from) ?? []), [to, -shift]]);
    sources.set(to, [...(sources.get(to) ?? []), [from, shift]]);
  }

  for (const layer of layers) {
    settle(
      layer,
      layer.map((_, index) => index),
      gap
    );
  }
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    const down = sweep % 2 === 0;
    const links = down ? sources : targets;
    for (const layer of down ? layers : [...layers].reverse()) {
      const wish = (item: Item) => {
        const near = links.get(item);
        if (!near) return item.cross;
        return mean(near.map(([other, shift]) => other.cross + shift));
      };
      const wishes = new Map(layer.map((item) => [item, wish(item)]));
      layer.sort((a, b) => wishes.get(a)! - wishes.get(b)!);
      settle(
        layer,
        layer.map((item) => wishes.get(item)!),
        gap
      );
    }
  }
  // Nodes that follow each other first, and after that long wires.
  const pairs = (list: Edge[]) =>
    list.flatMap((edge) => {
      const way = [edge.from, ...edge.via, edge.to].map((id) => items.get(id)!);
      const inside = ahead.has(edge) ? 0 : 1;
      const end = single.has(edge) ? way.length : way.length - 1;
      return way
        .slice(inside, end)
        .slice(1)
        .map((item, index): [Item, Item] => [way[inside + index]!, item]);
    });
  const forward = edges.filter((edge) => !edge.back);
  straighten(
    layers,
    [
      ...pairs(forward.filter((edge) => ahead.has(edge) && single.has(edge))),
      ...pairs(forward),
    ],
    neighbors,
    gap
  );
  return items;
}
