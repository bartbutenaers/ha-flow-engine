/** Changes to a flow that is being edited. Every change makes a copy, to undo it. */

import { kindFor, kindOf, portsOf } from "../nodes/index.ts";
import type { Connection, Flow, FlowNode, Port, Settings } from "../types.ts";

/** Room that a node takes, with the space around it. */
const STEP = { x: 320, y: 116 };

function newId(config: Settings, taken: object): string {
  const { type, nameOf } = kindFor(config);
  const name = config["alias"] ?? config[type];
  const words = typeof name === "string" && name ? name : (nameOf?.(config) ?? type);
  const base = words.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);
  const id = base || type;
  let result = id;
  for (let number = 2; result in taken; number++) result = `${id}_${number}`;
  return result;
}

const asNode = (config: Settings, links: FlowNode["links"]): FlowNode => ({
  type: kindFor(config).type,
  enabled: config["enabled"] !== false,
  links,
  config,
});

/** Behind a node if there is one, and never on top of another. */
function freePlace(flow: Flow, behind?: string): [number, number] {
  const places = Object.values(flow.layout ?? {}) as [number, number][];
  const start = behind && (flow.layout?.[behind] as [number, number] | undefined);
  let [x, y] = start
    ? [start[0] + STEP.x, start[1]]
    : [
        Math.min(0, ...places.map((place) => place[0])),
        Math.max(-STEP.y, ...places.map((place) => place[1])) + STEP.y,
      ];
  while (places.some((place) => Math.abs(place[0] - x) < 240 && Math.abs(place[1] - y) < 100)) {
    y += STEP.y;
  }
  return [x, y];
}

/** Add a node, connected to the one before it if that has a free place for it. */
export function addNode(flow: Flow, config: Settings, before?: string): { flow: Flow; id: string } {
  const id = newId(config, flow.nodes);
  const node = asNode(kindFor(config).clean?.(config) ?? config, {});
  const nodes = { ...flow.nodes, [id]: node };
  const last = before === undefined ? undefined : flow.nodes[before];
  let behind: string | undefined;
  if (before !== undefined && last && !kindOf(node).starts) {
    behind = before;
    // Never by itself to what happens after an error or a timeout.
    const usual = portsOf(last).slice(0, kindOf(last).twoSided ? 2 : 1);
    const free = usual.find((port: Port) => !last.links[port]?.length);
    if (free) nodes[before] = { ...last, links: { ...last.links, [free]: [id] } };
  }
  // Without saved places the drawing arranges all nodes by itself.
  const layout = flow.layout && { ...flow.layout, [id]: freePlace(flow, behind) };
  return { flow: { ...flow, nodes, layout }, id };
}

export function changeNode(flow: Flow, id: string, config: Settings): Flow {
  const node = asNode(config, {});
  // Such as the connection for a timeout, when there is no timeout anymore.
  for (const port of portsOf(node)) {
    const targets = flow.nodes[id]!.links[port];
    if (targets) node.links[port] = targets;
  }
  return { ...flow, nodes: { ...flow.nodes, [id]: node } };
}

export function removeNode(flow: Flow, id: string): Flow {
  const nodes: Flow["nodes"] = {};
  for (const [key, node] of Object.entries(flow.nodes)) {
    if (key === id) continue;
    const links = Object.entries(node.links).map(([port, to]) => [port, to.filter((x) => x !== id)]);
    // The same object if nothing changed, by which we know what to save.
    const used = Object.values(node.links).some((to) => to.includes(id));
    nodes[key] = used ? { ...node, links: Object.fromEntries(links) } : node;
  }
  const { [id]: _, ...places } = flow.layout ?? {};
  return { ...flow, nodes, layout: flow.layout && places };
}

/** Add or remove a connection. */
export function setLink(flow: Flow, { from, port, to }: Connection, add: boolean): Flow {
  const node = flow.nodes[from]!;
  const others = (node.links[port] ?? []).filter((id) => id !== to);
  const links = { ...node.links, [port]: add ? [...others, to] : others };
  return { ...flow, nodes: { ...flow.nodes, [from]: { ...node, links } } };
}
