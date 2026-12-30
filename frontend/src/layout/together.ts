/**
 * Several flows in one drawing, each in a frame of its own.
 *
 * Every flow is drawn as if it is alone, so it looks the same as on its own page. The
 * drawings then go below each other.
 */

import { nodeTitle } from "../explain.ts";
import type { Flow, FlowNodes } from "../types.ts";
import { draw, type Drawing, type Frame, type Size } from "./index.ts";

/** Room at the top of a frame, for the name of the flow and its buttons. */
const HEAD = 60;
/** Room between a frame and what is in it. */
const ROOM = 24;
/** Room between two frames. */
const GAP = 40;
/** A flow with one node is narrow, but the name and buttons also have to fit. */
const LEAST = 360;

/**
 * The id that a node gets here, because two flows can both have a node with the name
 * `lamp`.
 */
const together = (flow: string, node: string) => `${flow}/${node}`;

/** Turn such an id back into the flow and the node. Only the id of a flow can have a `/`. */
export function apart(id: string): { flow: string; node: string } {
  const at = id.lastIndexOf("/");
  return { flow: id.slice(0, at), node: id.slice(at + 1) };
}

/**
 * Make one flow that holds the nodes of all of them, because the drawing on the screen
 * can only show one. It is never saved.
 */
export function mergeFlows(flows: Flow[]): Flow {
  const nodes: FlowNodes = {};
  for (const flow of flows) {
    for (const [id, node] of Object.entries(flow.nodes)) {
      // A node without a name shows its id. Here that has the flow in it, so give the
      // node a name.
      const config = { ...node.config, alias: nodeTitle(id, node) };
      nodes[together(flow.flow_id, id)] = { ...node, config };
    }
  }
  return {
    flow_id: flows.map((flow) => flow.flow_id).join(" "),
    entity_id: "",
    alias: "",
    description: null,
    mode: "",
    nodes,
    layout: null,
    last_run: null,
  };
}

export function drawTogether(
  flows: Flow[],
  size: Size,
  vertical: boolean
): Drawing {
  const all: Drawing = {
    width: 0,
    height: 0,
    nodes: new Map(),
    links: [],
    exits: [],
    inputs: [],
    origin: { x: 0, y: 0 },
  };
  const frames: Frame[] = [];
  for (const { flow_id: id, nodes, layout } of flows) {
    const y = frames.length ? all.height + GAP : 0;
    const start = { x: ROOM, y: y + HEAD };
    const one = draw(nodes, size, vertical, layout, start);
    const key = (node: string) => together(id, node);
    for (const [node, place] of one.nodes) all.nodes.set(key(node), place);
    for (const link of one.links) {
      all.links.push({ ...link, from: key(link.from), to: key(link.to) });
    }
    for (const exit of one.exits) {
      all.exits.push({ ...exit, from: key(exit.from) });
    }
    for (const { to, at } of one.inputs) all.inputs.push({ to: key(to), at });
    all.width = Math.max(all.width, one.width + ROOM, LEAST);
    all.height = one.height + ROOM;
    frames.push({ id, x: 0, y, width: 0, height: all.height - y });
  }
  // All as wide as the widest one, which looks calmer.
  all.frames = frames.map((frame) => ({ ...frame, width: all.width }));
  return all;
}
