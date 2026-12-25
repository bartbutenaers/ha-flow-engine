/** Changes to the nodes of a flow that is being edited. Every change makes a copy. */

import { portsOf } from "./layout.ts";
import type { Flow, FlowNode, NodeType, Port, Settings } from "./types.ts";

/** Room that a node takes, with the space around it. */
const STEP = { x: 320, y: 116 };
const STEPS = ["delay", "wait_template", "wait_for_trigger", "event", "scene"];
const TREES = ["if", "choose", "parallel", "sequence", "triggers"];

/** The same as `_node_type` in config.py, because a new node is not saved yet. */
export function typeOf(config: Settings): NodeType {
  if ("wait_for_all" in config) return "wait_for_all";
  if ("trigger" in config || "platform" in config) return "trigger";
  if (["condition", "and", "or", "not"].some((key) => key in config)) return "condition";
  if ("stop" in config) return "stop";
  if ("repeat" in config) return "repeat";
  if ("variables" in config && !("action" in config)) return "variables";
  return "action";
}

/** What Home Assistant offers for its own editor, but a flow does with connections. */
export function treeKey(config: Settings): string | undefined {
  const repeat = config["repeat"];
  if (typeof repeat === "object" && repeat && ("while" in repeat || "until" in repeat)) {
    return "repeat";
  }
  return TREES.find((key) => key in config);
}

/** The steps inside a loop are nodes of their own here. */
function withoutSteps(config: Settings): Settings {
  if (typeof config["repeat"] !== "object" || !config["repeat"]) return config;
  const { sequence: _, ...repeat } = config["repeat"] as Settings;
  return { ...config, repeat };
}

function newId(config: Settings, taken: object): string {
  const type = typeOf(config);
  const name = config["alias"] ?? config[type] ?? config["action"];
  // An action without a name of its own, such as a delay.
  const other = STEPS.find((key) => key in config) ?? type;
  const words = typeof name === "string" && name ? name : other;
  const base = words.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40);
  const id = base || type;
  let result = id;
  for (let number = 2; result in taken; number++) result = `${id}_${number}`;
  return result;
}

const asNode = (config: Settings, links: FlowNode["links"]): FlowNode => ({
  type: typeOf(config),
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
  const node = asNode(withoutSteps(config), {});
  const nodes = { ...flow.nodes, [id]: node };
  const last = before === undefined ? undefined : flow.nodes[before];
  let behind: string | undefined;
  if (before !== undefined && last && node.type !== "trigger") {
    behind = before;
    const sides = last.type === "condition" || last.type === "repeat";
    // Never by itself to what happens after an error or a timeout.
    const usual = portsOf(last).slice(0, sides ? 2 : 1);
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
