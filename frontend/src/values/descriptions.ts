/**
 * How Home Assistant describes its newer triggers and conditions, such as
 * `light.turned_on`: what they work on, and which fields they have.
 *
 * It has no place for this in `hass`, as it has for actions. So it is kept here, once for
 * the whole panel.
 */

import type { Hass, ServiceField, Settings } from "../types.ts";
import { debug } from "../ui/debug.ts";

/** Also the word for them in the translations of Home Assistant. */
export type Side = "triggers" | "conditions";

export interface Description {
  target?: Settings | null;
  fields?: Record<string, ServiceField>;
}

const known: Record<Side, Record<string, Description>> = {
  triggers: {},
  conditions: {},
};

export const descriptionOf = (
  side: Side,
  keyword: string
): Description | undefined =>
  Object.hasOwn(known[side], keyword) ? known[side][keyword] : undefined;

/** Home Assistant sends them in parts, because integrations start one after the other. */
export function learn(side: Side, more: Record<string, Description>): void {
  Object.assign(known[side], more);
}

/**
 * Ask for the descriptions, and for new ones as long as the panel is open. Returns how to
 * stop, as other subscriptions do.
 */
export const followDescriptions = ({ connection }: Hass) =>
  (["triggers", "conditions"] as const).map((side) =>
    connection
      .subscribeMessage<Record<string, Description>>(
        (more) => learn(side, more),
        { type: `${side.slice(0, -1)}_platforms/subscribe` }
      )
      // Without them only some names and fields are plainer.
      .catch((err: unknown) => {
        debug(`no descriptions of ${side}`, err);
        return () => undefined;
      })
  );
