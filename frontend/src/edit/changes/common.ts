/**
 * Small things that several files in this folder need.
 *
 * A change never touches the flow itself, but returns a changed copy. So to undo it,
 * the old one only has to be put back.
 */

import { kindFor } from "../../nodes/index.ts";
import type { Flow, FlowNode, Settings } from "../../types.ts";

export type Place = [number, number];
export type Places = Record<string, Place>;

/**
 * The places of the nodes. While editing there is one for every node, or none at all,
 * so nobody has to check for missing ones.
 */
export const placesOf = (flow: Flow): Places | null =>
  flow.layout as Places | null;

/** Return an id that is not taken yet: `lamp`, `lamp_2`, `lamp_3` and so on. */
export function freeId(id: string, taken: object): string {
  let result = id;
  for (let number = 2; result in taken; number++) result = `${id}_${number}`;
  return result;
}

export const asNode = (
  config: Settings,
  links: FlowNode["links"]
): FlowNode => ({
  type: kindFor(config).type,
  enabled: config["enabled"] !== false,
  links,
  config,
});
