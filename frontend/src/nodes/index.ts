/** The types of nodes. A new one is a file here, and a line in the list below. */

import type { TextKey } from "../strings/index.ts";
import type { FlowNode, NodeType, Port, Settings } from "../types.ts";
import { action } from "./action.ts";
import { condition } from "./condition.ts";
import type { NodeKind } from "./kind.ts";
import { repeat } from "./repeat.ts";
import { stop } from "./stop.ts";
import { trigger } from "./trigger.ts";
import { variables } from "./variables.ts";
import { waitForAll } from "./wait-for-all.ts";
import { wait } from "./wait.ts";

/** The first that matches counts, so the action that takes everything is last. */
export const KINDS: NodeKind[] = [
  trigger,
  condition,
  stop,
  repeat,
  waitForAll,
  variables,
  wait,
  action,
];

const byType = new Map(KINDS.map((kind) => [kind.type, kind]));

/** The type of settings that the integration has not seen yet. */
export const kindFor = (config: Settings): NodeKind =>
  KINDS.find((kind) => kind.matches(config))!;

/** A type of a newer integration is shown as an action, instead of nothing at all. */
export const kindOf = (node: { type: NodeType }): NodeKind =>
  byType.get(node.type) ?? action;

export const portsOf = (node: FlowNode): Port[] =>
  kindOf(node).ports(node.config);

/** The word next to a connection. */
export function portText(node: FlowNode, port: Port): TextKey {
  const usual: Record<Port, TextKey> = {
    next: "port_next",
    then: "yes",
    else: "no",
    on_error: "error",
  };
  return kindOf(node).portText?.[port] ?? usual[port];
}
