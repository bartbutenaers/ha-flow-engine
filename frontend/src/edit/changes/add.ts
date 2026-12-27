/** Add a node. */

import { kindFor, kindOf, portsOf } from "../../nodes/index.ts";
import type { Flow, Port, Settings } from "../../types.ts";
import { asNode, freeId, type Place, placesOf } from "./common.ts";

/** Room that a node takes, with the space around it for wires. It fits the grid. */
export const STEP = { x: 340, y: 160 };

function newId(config: Settings, taken: object): string {
  const { type, nameOf } = kindFor(config);
  const name = config["alias"] ?? config[type];
  const words =
    typeof name === "string" && name ? name : (nameOf?.(config) ?? type);
  const base = words
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);
  return freeId(base || type, taken);
}

/**
 * Find a place for a new node: behind the node that it follows, and otherwise below.
 * Never on top of another one.
 */
function freePlace(flow: Flow, behind?: string): Place {
  const places = Object.values(placesOf(flow) ?? {});
  const start = behind && placesOf(flow)?.[behind];
  const [x, top] = start
    ? [start[0] + STEP.x, start[1]]
    : [
        Math.min(0, ...places.map((place) => place[0])),
        Math.max(-STEP.y, ...places.map((place) => place[1])) + STEP.y,
      ];
  let y = top;
  while (
    places.some(
      (place) => Math.abs(place[0] - x) < 240 && Math.abs(place[1] - y) < 100
    )
  ) {
    y += STEP.y;
  }
  return [x, y];
}

/** Add a node, connected to the one before it if that has a free place for it. */
export function addNode(
  flow: Flow,
  config: Settings,
  before?: string
): { flow: Flow; id: string } {
  const id = newId(config, flow.nodes);
  const node = asNode(kindFor(config).clean?.(config) ?? config, {});
  const nodes = { ...flow.nodes, [id]: node };
  const last = before === undefined ? undefined : flow.nodes[before];
  let behind: string | undefined;
  if (before !== undefined && last && !kindOf(node).starts) {
    behind = before;
    // Only the normal way out. A new node must not end up behind an error or a timeout
    // without somebody asking for that.
    const usual = portsOf(last).slice(0, kindOf(last).twoSided ? 2 : 1);
    const free = usual.find((port: Port) => !last.links[port]?.length);
    if (free) {
      nodes[before] = { ...last, links: { ...last.links, [free]: [id] } };
    }
  }
  // A flow without saved places is arranged by the drawing. Then a new node needs no
  // place.
  const layout = flow.layout && {
    ...flow.layout,
    [id]: freePlace(flow, behind),
  };
  return { flow: { ...flow, nodes, layout }, id };
}
