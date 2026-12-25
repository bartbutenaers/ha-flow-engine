/** The name, mode and other properties of a whole flow, in a form of Home Assistant. */

import { html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { fromForm, toForm } from "./properties.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";

const LEVELS = ["silent", "debug", "info", "warning", "error", "critical"];

@customElement("flow-properties")
export class FlowProperties extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) properties: Settings = {};

  private _text(key: string): string {
    return text(this.hass.language, key as TextKey);
  }

  private _choice(name: string, values: string[]) {
    const options = values.map((value) => ({ value, label: this._text(`${name}_${value}`) }));
    return { name, selector: { select: { mode: "dropdown", options } } };
  }

  protected override render() {
    const form = toForm(this.properties);
    // The other modes never have more than one run.
    const several = form["mode"] === "queued" || form["mode"] === "parallel";
    const number = (max: number) => ({ number: { min: 1, max, mode: "box" } });
    const schema = [
      { name: "alias", required: true, selector: { text: {} } },
      { name: "description", selector: { text: { multiline: true } } },
      this._choice("mode", ["single", "restart", "queued", "parallel"]),
      ...(several ? [{ name: "max", selector: number(100) }] : []),
      {
        name: "",
        type: "expandable",
        flatten: true,
        title: this._text("property_more"),
        schema: [
          this._choice("initial_state", ["last", "on", "off"]),
          this._choice("max_exceeded", LEVELS),
          { name: "max_steps", selector: number(100000) },
          { name: "trigger_variables", selector: { object: {} } },
        ],
      },
    ];
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${form}
        .schema=${schema}
        .computeLabel=${({ name }: { name: string }) => (name ? this._text(`property_${name}`) : "")}
        @value-changed=${(event: CustomEvent<{ value: Settings }>) => {
          event.stopPropagation();
          const detail = fromForm(this.properties, event.detail.value);
          this.dispatchEvent(new CustomEvent("properties", { detail }));
        }}
      ></ha-form>
    `;
  }
}
