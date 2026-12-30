/**
 * Give every node a place, and every connection a line.
 *
 * Nodes go in layers, each one after everything that leads to it. All of it is
 * worked out along a main axis (the direction of the flow) and a cross axis, so the
 * same code draws from left to right and, on a phone, from top to bottom.
 */

import { kindOf, portsOf } from "../nodes/index.ts";
import type { FlowNodes, Port } from "../types.ts";
import { arrange } from "./arrange.ts";
import { type Edge, edgesOf, markLoops } from "./edges.ts";
import type { NodeSize, Spot } from "./axes.ts";
import { snap } from "./snap.ts";
import { exitOf, inputOf } from "./wires/ends.ts";
import type { Area } from "./wires/grid.ts";
import { wires } from "./wires/index.ts";
import { pathOf } from "./wires/path.ts";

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
  /** The left top of the word next to it. */
  label: Point;
}

/** Where all connections to a node arrive. */
export interface Input {
  to: string;
  at: Point;
}

/** The box around one flow, when there are several in the drawing. */
export interface Frame extends Point, Size {
  /** The id of the flow. */
  id: string;
}

export interface Drawing extends Size {
  /** Only when there are several flows, see `together.ts`. */
  frames?: Frame[];
  nodes: Map<string, Point>;
  links: Link[];
  exits: Exit[];
  /** Not for a node that starts the flow, because nothing can lead to it. */
  inputs: Input[];
  /**
   * How far the drawing is shifted from the saved places. Those can be negative, and a
   * drawing has to start at zero.
   */
  origin: Point;
}

/** Room between two layers: for the words next to the dots, and for wires that turn. */
const GAP_LAYER = 110;
/** About the size of the longest word next to a dot. */
const LABEL = { width: 48, short: 36, height: 18 };
/**
 * Room between two nodes in the same layer. It fits three wires, and on a phone also a
 * word next to a dot.
 *
 * Together with the size of a node this is a whole number of steps of the grid, and so
 * is the room between layers. Otherwise arranged nodes would not be on the grid.
 */
const GAP_NODE = { right: 76, down: 72 };

/**
 * Use the places from flows.yaml, but only when every node has one. Mixed with places
 * that we choose, nodes could end up on top of each other.
 */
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

/** Return the middle of every node, and of the room that is kept for long wires. */
function middles(
  nodes: FlowNodes,
  edges: Edge[],
  size: NodeSize,
  saved: Map<string, Point> | undefined,
  gap: number
): Map<string, Spot> {
  const middle = new Map<string, Spot>();
  if (saved) {
    markLoops(nodes, edges);
    for (const [id, { x, y }] of saved) {
      middle.set(id, [x + size.main / 2, y + size.cross / 2]);
    }
  } else {
    const items = arrange(nodes, edges, size.cross, gap);
    const top = Math.min(
      ...Object.keys(nodes).map((id) => items.get(id)!.cross)
    );
    for (const { id, layer, cross } of items.values()) {
      // On the grid, so that a node that somebody moves can line up with the others.
      middle.set(id, [
        layer * (size.main + GAP_LAYER) + size.main / 2,
        snap(cross - top) + size.cross / 2,
      ]);
    }
  }
  return middle;
}

/** The left top of the word next to a dot. It is beside the wire, not on it. */
const labelAt = ({ x, y }: Point, down: boolean): Point =>
  down ? { x: x + 6, y: y + 12 } : { x: x + 12, y: y - LABEL.height - 2 };

export function draw(
  nodes: FlowNodes,
  size: Size,
  vertical = false,
  layout: Record<string, unknown> | null = null,
  /** Where the drawing starts. Not at zero when there is something else above it. */
  start: Point = { x: 0, y: 0 }
): Drawing {
  const ids = Object.keys(nodes);
  if (!ids.length) {
    return {
      width: 0,
      height: 0,
      nodes: new Map(),
      links: [],
      exits: [],
      inputs: [],
      origin: { x: 0, y: 0 },
    };
  }
  // From main and cross to x and y. On a phone those are swapped.
  const point = ([main, cross]: Spot): Point =>
    vertical ? { x: cross, y: main } : { x: main, y: cross };
  const node: NodeSize = vertical
    ? { main: size.height, cross: size.width }
    : { main: size.width, cross: size.height };

  const edges = edgesOf(nodes);
  const saved = vertical ? undefined : savedPlaces(nodes, layout);
  const all = middles(
    nodes,
    edges,
    node,
    saved,
    vertical ? GAP_NODE.down : GAP_NODE.right
  );
  const middle = new Map(ids.map((id) => [id, all.get(id)!]));

  const used = new Set(edges.map(({ from, port }) => `${from} ${port}`));
  const exits = ids.flatMap((from) =>
    portsOf(nodes[from]!).map((port): Exit => {
      const at = point(exitOf(port, middle.get(from)!, node));
      const label = labelAt(at, vertical !== (port === "on_error"));
      return { from, port, at, label };
    })
  );
  const inputs = ids
    .filter((id) => !kindOf(nodes[id]!).starts)
    .map((to): Input => ({ to, at: point(inputOf(middle.get(to)!, node)) }));
  const labels = exits
    .filter(({ from, port }) => port !== "next" && used.has(`${from} ${port}`))
    .map(({ port, label: { x, y } }): Area => {
      const width = port === "on_error" ? LABEL.short : LABEL.width;
      const [right, bottom] = [x + width, y + LABEL.height];
      return vertical ? [y, bottom, x, right] : [x, right, y, bottom];
    });
  const lines = wires(edges, middle, node, labels).map(
    ({ corners, by, to }) => ({
      by,
      to,
      points: corners.map(point),
    })
  );

  const places = [...middle].map(([id, spot]): [string, Point] => {
    const { x, y } = point(spot);
    return [id, { x: x - size.width / 2, y: y - size.height / 2 }];
  });
  // Shift everything so that the drawing starts at zero. Count the wires too, because
  // they can go around the outside.
  const bounds = [
    ...lines.flatMap(({ points }) => points),
    ...places.flatMap(([, { x, y }]) => [
      { x, y },
      { x: x + size.width, y: y + size.height },
    ]),
  ];
  const [xs, ys] = [bounds.map(({ x }) => x), bounds.map(({ y }) => y)];
  const origin = {
    x: start.x - Math.min(...xs),
    y: start.y - Math.min(...ys),
  };
  const move = ({ x, y }: Point): Point => ({
    x: x + origin.x,
    y: y + origin.y,
  });
  const moved = lines.map(({ points, ...line }) => ({
    ...line,
    points: points.map(move),
  }));
  return {
    width: Math.max(...xs) + origin.x,
    height: Math.max(...ys) + origin.y,
    nodes: new Map(places.map(([id, place]) => [id, move(place)])),
    links: edges.map(({ from, port, to }, index) => ({
      from,
      port,
      to,
      path: pathOf(moved[index]!, moved),
    })),
    exits: exits.map((exit) => ({
      ...exit,
      at: move(exit.at),
      label: move(exit.label),
    })),
    inputs: inputs.map(({ to, at }) => ({ to, at: move(at) })),
    origin,
  };
}
