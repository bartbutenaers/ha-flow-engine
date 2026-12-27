/** Say in plain words what a node does, and what happened there. */

import { duration, errorText, secondsBetween } from "./format.ts";
import { kindOf } from "./nodes/index.ts";
import { text } from "./strings/index.ts";
import type { FlowNode, Hass, Run, Step } from "./types.ts";

/** How long a run took. Empty when it was done at once. */
export function runDuration(
  hass: Hass,
  run: { started: string; finished: string | null }
): string {
  const seconds = secondsBetween(run);
  return seconds < 0.1 ? "" : duration(hass, seconds);
}

/** `lamp_aan` reads better as "Lamp aan". */
export function nodeTitle(id: string, node: FlowNode): string {
  const alias = node.config["alias"];
  if (typeof alias === "string" && alias) return alias;
  const words = id.replaceAll("_", " ").trim() || id;
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** What a node is set to do, in a few words. */
export const describeNode = (hass: Hass, node: FlowNode): string =>
  kindOf(node).describe(hass, node.config);

/** What happened at one visit to a node. */
export function explainStep(hass: Hass, node: FlowNode, step: Step): string {
  // An error or a skipped node reads the same for every type. The rest is up to the
  // type.
  if (step.outcome === "error") {
    return text(hass.language, "failed", {
      error: errorText(step.error ?? "", hass),
    });
  }
  if (step.outcome === "skipped") return text(hass.language, "skipped");
  if (step.outcome === "cancelled") return text(hass.language, "interrupted");
  return kindOf(node).explain?.(hass, node, step) ?? "";
}

/** What happened at a node in a run, going by its last visit. */
export function explainNode(
  hass: Hass,
  id: string,
  node: FlowNode,
  run: Run
): string {
  const step = lastStep(run, id);
  if (step) return explainStep(hass, node, step);
  return text(hass.language, run.visits[id] ? "times" : "not_reached", {
    count: run.visits[id] ?? 0,
  });
}

export function lastStep(run: Run, id: string): Step | undefined {
  return run.steps.findLast((step) => step.node === id);
}
