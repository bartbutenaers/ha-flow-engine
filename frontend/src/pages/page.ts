/** One screen of the panel. Every page is a file of its own. */

import type { Flow, FlowList, Hass } from "../types.ts";

export interface PageContext {
  hass: Hass;
  narrow: boolean;
  /** The address of the panel itself, and what comes after it. */
  base: string;
  path: string;
  /** The flow in the address, if it is there. */
  flow?: Flow | undefined;
  data?: FlowList | undefined;
  error?: string | undefined;
  /** Still looking for the flow in the address, or sure that it is not there. */
  searching: boolean;
  gone: boolean;
}

export interface Page {
  shows(context: PageContext): boolean;
  render(context: PageContext): unknown;
}
