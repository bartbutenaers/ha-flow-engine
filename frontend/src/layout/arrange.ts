/**
 * Chooses a place for every node. For a flow without saved places, on a phone, and for
 * the button to arrange the nodes.
 */

import type { FlowNodes } from "../types.ts";
import { type Edge, layersOf, markLoops } from "./edges.ts";
import { SIDE } from "./sides.ts";

interface Item {
  id: string;
  layer: number;
  cross: number;
  size: number;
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
  const neighbors: [string, string, number][] = [];
  edges.forEach((edge, index) => {
    if (edge.back) return;
    let previous = edge.from;
    // Nodes behind an error go to the bottom. The dot for errors is there too, so wires
    // cross less.
    const pull =
      Math.sign(SIDE[edge.port]) * (edge.port === "on_error" ? 2 : 1);
    for (
      let layer = layerOf.get(edge.from)! + 1;
      layer < layerOf.get(edge.to)!;
      layer++
    ) {
      const id = `#${index}.${layer}`;
      add(id, layer, LANE_SIZE);
      edge.via.push(id);
      neighbors.push([previous, id, pull]);
      previous = id;
    }
    neighbors.push([previous, edge.to, pull]);
  });

  const sources = new Map<string, [string, number][]>();
  const targets = new Map<string, [string, number][]>();
  for (const [from, to, pull] of neighbors) {
    targets.set(from, [...(targets.get(from) ?? []), [to, pull]]);
    sources.set(to, [...(sources.get(to) ?? []), [from, pull]]);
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
        const near = links.get(item.id);
        if (!near) return item.cross;
        return mean(
          near.map(
            ([id, pull]) =>
              items.get(id)!.cross + (down ? 1 : -1) * pull * (nodeSize / 2)
          )
        );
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
  return items;
}
