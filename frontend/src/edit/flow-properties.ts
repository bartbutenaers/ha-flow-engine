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

  private _say = (key: TextKey) => text(this.hass.language, key);

  private _label = ({ name }: { name: string }) => labelOf(name, this._say);

  private _changed(event: CustomEvent<{ value: Settings }>): void {
    event.stopPropagation();
    const detail = fromForm(this.properties, event.detail.value);
    this.dispatchEvent(new CustomEvent("properties", { detail }));
  }

  protected override render() {
    const form = toForm(this.properties);
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${form}
        .schema=${schemaOf(form, this._say)}
        .computeLabel=${this._label}
        @value-changed=${this._changed}
      ></ha-form>
    `;
  }
}
