/** The top of the frame around a flow: its name, its switch, and two buttons. */

import { mdiArrowExpand, mdiClose } from "@mdi/js";
import { html } from "lit";

import { text } from "../strings/index.ts";
import type { Flow, Hass } from "../types.ts";
import { flowSwitch } from "../ui/flow-switch.ts";
import { icon } from "../ui/icons.ts";

export function frameHead(
  hass: Hass,
  flow: Flow,
  open: () => void,
  remove: () => void
) {
  const name = flow.alias;
  const button = (path: string, label: string, click: () => void) => html`
    <button class="round" title=${label} aria-label=${label} @click=${click}>
      ${icon(path)}
    </button>
  `;
  return html`
    <header>
      <h2 title=${name}>${name}</h2>
      ${flowSwitch(hass, flow)}
      ${button(mdiArrowExpand, text(hass.language, "together_open", { name }), open)}
      ${button(mdiClose, text(hass.language, "together_remove", { name }), remove)}
    </header>
  `;
}
