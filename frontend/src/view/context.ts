/** What the actions and cards can use while somebody looks at a flow. */

import type { Flow, Hass } from "../types.ts";
import type { Runs } from "./runs.ts";

export interface ViewContext {
  hass: Hass;
  flow: Flow;
  runs: Runs;
  /** The id of the chosen node. */
  node?: string | undefined;
  error?: string | undefined;
  edit(): void;
  /** Show the flow as text. */
  yaml(): void;
  /** Go to the page where other flows can be added to the drawing. */
  together(): void;
}
