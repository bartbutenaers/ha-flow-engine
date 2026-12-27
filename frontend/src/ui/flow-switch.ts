/** The switch that turns a flow on or off. */

import { html } from "lit";

import { text } from "../strings/index.ts";
import type { Flow, Hass } from "../types.ts";

export function flowSwitch(hass: Hass, { entity_id, alias: name }: Flow) {
  const current = hass.states[entity_id]?.state;
  const toggle = (event: Event) => {
    const { checked } = event.target as HTMLInputElement;
    const action = checked ? "turn_on" : "turn_off";
    void hass.callService("flow", action, {}, { entity_id });
  };
  return html`
    <label class="switch">
      <input
        type="checkbox"
        role="switch"
        .checked=${current === "on"}
        aria-checked=${current === "on" ? "true" : "false"}
        ?disabled=${current !== "on" && current !== "off"}
        aria-label=${text(hass.language, "switch", { name })}
        @change=${toggle}
      />
      <span class="track"></span>
    </label>
  `;
}
