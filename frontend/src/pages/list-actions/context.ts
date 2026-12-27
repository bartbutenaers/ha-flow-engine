import type { Hass } from "../../types.ts";

/** What the buttons above the list can use. */
export interface ListContext {
  hass: Hass;
  base: string;
  /** The ids of the flows that somebody ticked. */
  ticked: string[];
}
