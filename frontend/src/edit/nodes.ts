/** What the editors of Home Assistant tell, as changes to the draft. */

import { kindFor } from "../nodes/index.ts";
import type { Settings } from "../types.ts";
import { addNode } from "./changes/add.ts";
import { removeNodes } from "./changes/remove.ts";
import { changeNode } from "./changes/settings.ts";
import type { EditContext } from "./context.ts";

/**
 * Add nodes, one after the other. The first one goes behind the chosen node. With several
 * chosen nodes nobody knows which one is meant.
 */
export function addNodes(
  context: EditContext,
  configs: Settings[],
  behind = context.selected.length === 1 ? context.selected[0] : undefined
): void {
  const { session, select, text } = context;
  for (const config of configs) {
    const name = kindFor(config).refuses?.(config);
    session.set({ error: name && text("edit_tree", { name }) });
    if (name) return;
    const { flow, id } = addNode(session.draft!, config, behind);
    session.change(flow);
    behind = id;
    select([id]);
  }
}

/** Change a node. The editor of Home Assistant can also copy it, or remove it. */
export function setNode(
  context: EditContext,
  id: string,
  configs: Settings[]
): void {
  const { session } = context;
  const [config, ...copies] = configs;
  if (!config) {
    session.change(removeNodes(session.draft!, [id]));
    return;
  }
  session.change(changeNode(session.draft!, id, config), `settings ${id}`);
  if (copies.length) addNodes(context, copies, id);
}
