/** The name, mode and other properties of a whole flow, in a form of Home Assistant. */

import { html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { text, type TextKey } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import { fromForm, labelOf, schemaOf, toForm } from "./properties/form.ts";

@customElement("flow-properties")
export class FlowProperties extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) properties: Settings = {};

  protected override render() {
    const say = (key: TextKey) => text(this.hass.language, key);
    const form = toForm(this.properties);
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${form}
        .schema=${schemaOf(form, say)}
        .computeLabel=${({ name }: { name: string }) => labelOf(name, say)}
        @value-changed=${(event: CustomEvent<{ value: Settings }>) => {
          event.stopPropagation();
          const detail = fromForm(this.properties, event.detail.value);
          this.dispatchEvent(new CustomEvent("properties", { detail }));
        }}
      ></ha-form>
    `;
  }
}
