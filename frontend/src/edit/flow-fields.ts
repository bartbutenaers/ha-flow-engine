/** The settings of a node that is not from Home Assistant: a name, and its own fields. */

import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import type { Field } from "../nodes/kind.ts";
import { text } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";

@customElement("flow-fields")
export class FlowFields extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) config!: Settings;
  @property({ attribute: false }) fields: Field[] = [];

  private get _name(): Field {
    return {
      label: "name",
      selector: { text: {} },
      value: this.config["alias"] ?? "",
      change: (alias) => {
        const { alias: _, ...rest } = this.config;
        return alias ? { alias, ...rest } : rest;
      },
    };
  }

  protected override render() {
    return [this._name, ...this.fields].map(
      ({ label, selector, value, change }) => {
        const changed = (event: CustomEvent<{ value?: unknown }>) => {
          event.stopPropagation();
          const detail = [change(event.detail.value)];
          this.dispatchEvent(new CustomEvent("configs", { detail }));
        };
        return html`
          <ha-selector
            .hass=${this.hass}
            .label=${text(this.hass.language, label)}
            .selector=${selector}
            .value=${value}
            .required=${false}
            @value-changed=${changed}
          ></ha-selector>
        `;
      }
    );
  }

  static override styles = css`
    :host {
      display: block;
    }
  `;
}
