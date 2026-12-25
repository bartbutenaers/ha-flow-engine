/**
 * Give every node a place, and every connection a line.
 *
 * Nodes go in layers, each one after everything that leads to it. All of it is
 * worked out along a main axis (the direction of the flow) and a cross axis, so the
 * same code draws from left to right and, on a phone, from top to bottom.
 */

import type { FlowNode, FlowNodes, Port } from "./types.ts";

export interface Size {
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface Link {
  from: string;
  port: Port;
  to: string;
  path: string;
}

/** Where a connection leaves a node, also when there is none yet. */
export interface Exit {
  from: string;
  port: Port;
  at: Point;
  label: Point;
}

export interface Drawing extends Size {
  nodes: Map<string, Point>;
  links: Link[];
  exits: Exit[];
  /** How far everything was moved from the saved places. */
  origin: Point;
}

interface Edge {
  from: string;
  port: Port;
  to: string;
  back: boolean;
  /** Lanes on the layers in between. */
  via: string[];
}

interface Item {
  id: string;
  layer: number;
  cross: number;
  size: number;
}

/** `[main, cross]` */
type Spot = [number, number];

const GAP_LAYER = 90;
const GAP_NODE = 32;
const GAP_LANE = 18;
const LANE_SIZE = 12;
const PORTS: Port[] = ["next", "then", "else", "on_error"];
/** Where a connection leaves the node, as part of its size from the middle. */
const SIDE: Record<Port, number> = { next: 0, then: -0.25, else: 0.25, on_error: 0.5 };
/** How far the line for errors goes down before it turns. */
const DROP = 14;
const SWEEPS = 8;

/** The connections a node can have, the same as `_ALLOWED_LINKS` in config.py. */
export function portsOf({ type, config }: FlowNode): Port[] {
  switch (type) {
    case "condition":
    case "repeat":
      return ["then", "else"];
    case "stop":
      return [];
    case "trigger":
    case "wait_for_all":
      return ["next"];
    default: {
      const waits = "wait_for_trigger" in config || "wait_template" in config;
      return waits && "timeout" in config ? PORTS.filter((port) => port !== "then") : ["next", "on_error"];
    }
  }
}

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

/** Mark the connections that close a loop. With those, the layers would never end. */
function markLoops(nodes: FlowNodes, edges: Edge[]): string[] {
  const out = new Map<string, Edge[]>();
  for (const edge of edges) {
    out.set(edge.from, [...(out.get(edge.from) ?? []), edge]);
  }
  const state = new Map<string, "open" | "closed">();
  const order: string[] = [];
  const ids = Object.keys(nodes);
  // Loose nodes too, because people make those while they are editing.
  const starts = [
    ...ids.filter((id) => nodes[id]!.type === "trigger"),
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

/** Layer of every node: one more than the last node that leads to it. */
function layersOf(order: string[], edges: Edge[]): Map<string, number> {
  const layers = new Map(order.map((id) => [id, 0]));
  const forward = edges.filter((edge) => !edge.back);
  for (let changed = true; changed; ) {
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

const mean = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/** Move the items of a layer to where they want to be, without overlap. */
function settle(layer: Item[], wanted: number[]): void {
  let edge = -Infinity;
  const placed = layer.map((item, index) => {
    const cross = Math.max(wanted[index]!, edge + item.size / 2);
    edge = cross + item.size / 2 + GAP_NODE;
    return cross;
  });
  const shift = mean(placed.map((cross, index) => wanted[index]! - cross));
  layer.forEach((item, index) => (item.cross = placed[index]! + shift));
}

function arrange(nodes: FlowNodes, edges: Edge[], nodeSize: number): Map<string, Item> {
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

  // Long connections get a lane of their own through the layers in between.
  const neighbors: [string, string, number][] = [];
  edges.forEach((edge, index) => {
    if (edge.back) return;
    let previous = edge.from;
    // What goes wrong is drawn lower, so the lines cross less.
    const pull = Math.sign(SIDE[edge.port]) * (edge.port === "on_error" ? 2 : 1);
    for (let layer = layerOf.get(edge.from)! + 1; layer < layerOf.get(edge.to)!; layer++) {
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

  for (const layer of layers) settle(layer, layer.map((_, index) => index));
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    const down = sweep % 2 === 0;
    const links = down ? sources : targets;
    for (const layer of down ? layers : [...layers].reverse()) {
      const wish = (item: Item) => {
        const near = links.get(item.id);
        if (!near) return item.cross;
        return mean(
          near.map(
            ([id, pull]) => items.get(id)!.cross + (down ? 1 : -1) * pull * (nodeSize / 2),
          ),
        );
      };
      const wishes = new Map(layer.map((item) => [item, wish(item)]));
      layer.sort((a, b) => wishes.get(a)! - wishes.get(b)!);
      settle(layer, layer.map((item) => wishes.get(item)!));
    }
  }
  return items;
}

/** Use the places from flows.yaml. All or none, or nodes would end up on each other. */
function savedPlaces(
  nodes: FlowNodes,
  layout: Record<string, unknown> | null,
): Map<string, Point> | undefined {
  const places = new Map<string, Point>();
  for (const id of Object.keys(nodes)) {
    const place = layout?.[id];
    if (!Array.isArray(place) || !place.slice(0, 2).every(Number.isFinite)) return undefined;
    if (place.length < 2) return undefined;
    places.set(id, { x: place[0], y: place[1] });
  }
  return places;
}

export function draw(
  nodes: FlowNodes,
  size: Size,
  vertical = false,
  layout: Record<string, unknown> | null = null,
): Drawing {
  if (!Object.keys(nodes).length) {
    return { width: 0, height: 0, nodes: new Map(), links: [], exits: [], origin: { x: 0, y: 0 } };
  }
  const mainSize = vertical ? size.height : size.width;
  const crossSize = vertical ? size.width : size.height;
  const edges = edgesOf(nodes);

  // Middle of every node on both axes.
  const middle = new Map<string, Spot>();
  const saved = vertical ? undefined : savedPlaces(nodes, layout);
  if (saved) {
    markLoops(nodes, edges);
    for (const [id, { x, y }] of saved) {
      middle.set(id, [x + mainSize / 2, y + crossSize / 2]);
    }
  } else {
    for (const item of arrange(nodes, edges, crossSize).values()) {
      middle.set(item.id, [item.layer * (mainSize + GAP_LAYER) + mainSize / 2, item.cross]);
    }
  }

  const ids = Object.keys(nodes);
  const leftmost = Math.min(...ids.map((id) => middle.get(id)![0])) - mainSize / 2;
  const topmost =
    Math.min(...ids.map((id) => middle.get(id)![1] - crossSize / 2), ...[...middle.values()].map((spot) => spot[1]));
  const hasLoop = edges.some((edge) => edge.back);
  // A line that goes back needs some room at the side.
  const shift: Spot = [(hasLoop ? 40 : 0) - leftmost, -topmost];
  for (const [id, [main, cross]] of middle) {
    middle.set(id, [main + shift[0], cross + shift[1]]);
  }
  const spots = [...middle.values()];
  let mainEnd = Math.max(...spots.map((spot) => spot[0])) + mainSize / 2 + (hasLoop ? 40 : 0);
  let crossEnd = Math.max(...ids.map((id) => middle.get(id)![1])) + crossSize / 2;
  crossEnd = Math.max(crossEnd, ...spots.map((spot) => spot[1]));

  const xy = ([main, cross]: Spot): string =>
    vertical ? `${round(cross)} ${round(main)}` : `${round(main)} ${round(cross)}`;
  const point = ([main, cross]: Spot): Point =>
    vertical ? { x: cross, y: main } : { x: main, y: cross };

  const links = edges.map((edge): Link => {
    const [fromMain, fromCross] = middle.get(edge.from)!;
    const [toMain, toCross] = middle.get(edge.to)!;
    // Errors leave in the middle of the bottom, everything else at the end.
    const failed = edge.port === "on_error";
    const exit: Spot[] = failed
      ? [
          [fromMain, fromCross + crossSize / 2],
          [fromMain, fromCross + crossSize / 2 + DROP],
        ]
      : [];
    const start: Spot = failed
      ? [fromMain + mainSize / 2 + 8, fromCross + crossSize / 2 + DROP]
      : [fromMain + mainSize / 2, fromCross + SIDE[edge.port] * crossSize];
    const end: Spot = [toMain - mainSize / 2, toCross];
    const base = { from: edge.from, port: edge.port, to: edge.to };

    // Saved places can also put the next node on the wrong side.
    if (edge.back || end[0] < start[0] + 10) {
      // Below everything, or in between when one is well below the other.
      const between = saved && Math.abs(toCross - fromCross) > crossSize + 2 * GAP_LANE;
      if (!between) crossEnd += GAP_LANE;
      const lane = between ? (fromCross + toCross) / 2 : crossEnd;
      const corners: Spot[] = [
        ...exit,
        start,
        [start[0] + 24, start[1]],
        [start[0] + 24, lane],
        [end[0] - 24, lane],
        [end[0] - 24, end[1]],
        end,
      ];
      mainEnd = Math.max(mainEnd, start[0] + 40);
      return { ...base, path: rounded(corners, xy) };
    }

    const stops: Spot[] = [start];
    for (const id of edge.via) {
      const [main, cross] = middle.get(id)!;
      stops.push([main - mainSize / 2, cross], [main + mainSize / 2, cross]);
    }
    stops.push(end);
    let path = exit.length ? rounded([...exit, start], xy) : `M ${xy(start)}`;
    for (let index = 1; index < stops.length; index++) {
      const from = stops[index - 1]!;
      const to = stops[index]!;
      if (from[1] === to[1]) {
        path += ` L ${xy(to)}`;
      } else {
        const half = (from[0] + to[0]) / 2;
        path += ` C ${xy([half, from[1]])} ${xy([half, to[1]])} ${xy(to)}`;
      }
    }
    return { ...base, path };
  });

  const exits = ids.flatMap((from) =>
    portsOf(nodes[from]!).map((port): Exit => {
      const [main, cross] = middle.get(from)!;
      const at: Spot =
        port === "on_error"
          ? [main, cross + crossSize / 2]
          : [main + mainSize / 2, cross + SIDE[port] * crossSize];
      const label: Spot = port === "on_error" ? [main + 34, at[1] + DROP] : [at[0] + 20, at[1]];
      return { from, port, at: point(at), label: point(label) };
    }),
  );

  const places = new Map<string, Point>();
  for (const id of ids) {
    const { x, y } = point(middle.get(id)!);
    places.set(id, { x: x - size.width / 2, y: y - size.height / 2 });
  }
  const end = point([mainEnd, crossEnd]);
  return { width: end.x, height: end.y, nodes: places, links, exits, origin: point(shift) };
}

/** Nobody sees the difference, and the page gets smaller. */
const round = (value: number) => Math.round(value * 10) / 10;

/** Straight lines with round corners. */
function rounded(corners: Spot[], xy: (spot: Spot) => string): string {
  let path = `M ${xy(corners[0]!)}`;
  for (let index = 1; index < corners.length - 1; index++) {
    const [previous, corner, next] = [corners[index - 1]!, corners[index]!, corners[index + 1]!];
    const toward = (other: Spot): Spot => {
      const length = Math.hypot(other[0] - corner[0], other[1] - corner[1]) || 1;
      const part = Math.min(10, length / 2) / length;
      return [
        corner[0] + (other[0] - corner[0]) * part,
        corner[1] + (other[1] - corner[1]) * part,
      ];
    };
    path += ` L ${xy(toward(previous))} Q ${xy(corner)} ${xy(toward(next))}`;
  }
  return `${path} L ${xy(corners[corners.length - 1]!)}`;
}
