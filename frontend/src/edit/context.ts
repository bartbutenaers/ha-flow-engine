/** What the actions and cards can use while somebody edits a flow. */

import type { TextKey } from "../strings/index.ts";
import type { Flow, Hass } from "../types.ts";
import type { Dialog } from "./dialogs.ts";
import type { EditSession } from "./session.ts";

export interface EditContext {
  hass: Hass;
  session: EditSession;
  /** The flow as it is being edited. */
  draft: Flow;
  /** The flow as it is now, to notice changes by somebody else. */
  flow: Flow;
  /** A run of the flow is going on. Saving would stop it. */
  running: boolean;
  /** On a phone, where nodes cannot be moved. */
  narrow: boolean;
  /** The ids of the chosen nodes. */
  selected: string[];
  /** Choose nodes, and bring them into view. */
  select(ids: string[]): void;
  /** Open the dialog of Home Assistant to add a node of this type. */
  addWith(type: Dialog): void;
  /** Let the panel choose the places of all nodes, for the button to arrange them. */
  arrange(): void;
  /** Show the flow as text, with the changes that are not saved yet. */
  yaml(): void;
  /** Stop editing, without saving. */
  leave(): void;
  /** Delete the whole flow. */
  remove(): void;
  /** Show a short message that goes away by itself. */
  notify(message: string): void;
  text(key: TextKey, values?: Record<string, string | number>): string;
}
