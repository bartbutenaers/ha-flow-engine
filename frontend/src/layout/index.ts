/**
 * Give every node a place, and every connection a line.
 *
 * Nodes go in layers, each one after everything that leads to it. All of it is
 * worked out along a main axis (the direction of the flow) and a cross axis, so the
 * same code draws from left to right and, on a phone, from top to bottom.
 */

import { portsOf } from "../nodes/index.ts";
import type { FlowNodes, Port } from "../types.ts";
import { arrange } from "./arrange.ts";
import { type Edge, edgesOf, markLoops } from "./edges.ts";
import {
  GAP_LANE,
  lineBack,
  lineForward,
  type NodeSize,
  route,
  type Spot,
} from "./lines.ts";
import { DROP, SIDE } from "./sides.ts";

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

const GAP_LAYER = 90;
/** Room at the side for a line that goes back. */
const GAP_SIDE = 40;

/** Use the places from flows.yaml. All or none, or nodes would end up on each other. */
function savedPlaces(
  nodes: FlowNodes,
  layout: Record<string, unknown> | null
): Map<string, Point> | undefined {
  const places = new Map<string, Point>();
  for (const id of Object.keys(nodes)) {
    const place = layout?.[id];
    if (!Array.isArray(place) || !place.slice(0, 2).every(Number.isFinite)) {
      return undefined;
    }
    if (place.length < 2) return undefined;
    places.set(id, { x: place[0], y: place[1] });
  }
  return places;
}

/** The middle of every node and lane, on both axes. */
function middles(
  nodes: FlowNodes,
  edges: Edge[],
  size: NodeSize,
  saved: Map<string, Point> | undefined
): Map<string, Spot> {
  const middle = new Map<string, Spot>();
  if (saved) {
    markLoops(nodes, edges);
    for (const [id, { x, y }] of saved) {
      middle.set(id, [x + size.main / 2, y + size.cross / 2]);
    }
  } else {
    for (const { id, layer, cross } of arrange(
      nodes,
      edges,
      size.cross
    ).values()) {
      middle.set(id, [layer * (size.main + GAP_LAYER) + size.main / 2, cross]);
    }
  }
  return middle;
}

/** Move everything so that it starts at zero. Returns how far that was. */
function toZero(
  middle: Map<string, Spot>,
  ids: string[],
  size: NodeSize,
  side: number
): Spot {
  const left = Math.min(...ids.map((id) => middle.get(id)![0])) - size.main / 2;
  const top = Math.min(
    ...ids.map((id) => middle.get(id)![1] - size.cross / 2),
    ...[...middle.values()].map((spot) => spot[1])
  );
  const shift: Spot = [side - left, -top];
  for (const [id, [main, cross]] of middle) {
    middle.set(id, [main + shift[0], cross + shift[1]]);
  }
  return shift;
}

export function draw(
  nodes: FlowNodes,
  size: Size,
  vertical = false,
  layout: Record<string, unknown> | null = null
): Drawing {
  const ids = Object.keys(nodes);
  if (!ids.length) {
    return {
      width: 0,
      height: 0,
      nodes: new Map(),
      links: [],
      exits: [],
      origin: { x: 0, y: 0 },
    };
  }
  const point = ([main, cross]: Spot): Point =>
    vertical ? { x: cross, y: main } : { x: main, y: cross };
  const text = (spot: Spot): string => {
    const { x, y } = point(spot);
    return `${round(x)} ${round(y)}`;
  };
  const node: NodeSize = vertical
    ? { main: size.height, cross: size.width }
    : { main: size.width, cross: size.height };

  const edges = edgesOf(nodes);
  const saved = vertical ? undefined : savedPlaces(nodes, layout);
  const middle = middles(nodes, edges, node, saved);
  const side = edges.some((edge) => edge.back) ? GAP_SIDE : 0;
  const shift = toZero(middle, ids, node, side);

  const spots = [...middle.values()];
  let mainEnd =
    Math.max(...spots.map((spot) => spot[0])) + node.main / 2 + side;
  let crossEnd = Math.max(
    ...ids.map((id) => middle.get(id)![1] + node.cross / 2),
    ...spots.map((spot) => spot[1])
  );

  const links = edges.map((edge): Link => {
    const base = { from: edge.from, port: edge.port, to: edge.to };
    const line = route(edge, middle, node);
    if (!line.back) {
      const lanes = edge.via.map((id) => middle.get(id)!);
      return { ...base, path: lineForward(line, lanes, node.main, text) };
    }
    // Below everything, or in between when one is well below the other.
    const between =
      saved && Math.abs(line.to[1] - line.from[1]) > node.cross + 2 * GAP_LANE;
    if (!between) crossEnd += GAP_LANE;
    mainEnd = Math.max(mainEnd, line.start[0] + GAP_SIDE);
    const lane = between ? (line.from[1] + line.to[1]) / 2 : crossEnd;
    return { ...base, path: lineBack(line, lane, text) };
  });

  const exits = ids.flatMap((from) =>
    portsOf(nodes[from]!).map((port): Exit => {
      const [main, cross] = middle.get(from)!;
      const error = port === "on_error";
      const at: Spot = [
        error ? main : main + node.main / 2,
        cross + SIDE[port] * node.cross,
      ];
      const label: Spot = error
        ? [main + 34, at[1] + DROP]
        : [at[0] + 20, at[1]];
      return { from, port, at: point(at), label: point(label) };
    })
  );

  const places = new Map<string, Point>();
  for (const id of ids) {
    const { x, y } = point(middle.get(id)!);
    places.set(id, { x: x - size.width / 2, y: y - size.height / 2 });
  }
  const end = point([mainEnd, crossEnd]);
  return {
    width: end.x,
    height: end.y,
    nodes: places,
    links,
    exits,
    origin: point(shift),
  };
}

/** Nobody sees the difference, and the page gets smaller. */
const round = (value: number) => Math.round(value * 10) / 10;
