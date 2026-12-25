/** What more changes to a flow need. Every change makes a copy, to undo it. */

import { kindFor } from "../../nodes/index.ts";
import type { Flow, FlowNode, Settings } from "../../types.ts";

export type Place = [number, number];
export type Places = Record<string, Place>;

/** The places of a flow that is being edited, which are always complete or not there. */
export const placesOf = (flow: Flow): Places | null =>
  flow.layout as Places | null;

/** An id that is not there yet. */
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
