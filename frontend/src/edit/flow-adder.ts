/**
 * Opens the dialogs of Home Assistant to add a trigger, condition or action.
 *
 * Home Assistant only opens such a dialog from a button in its own editor. So those
 * buttons are here, where nobody sees them, and our toolbar presses them.
 */

import { css, html, LitElement } from "lit";
import { customElement, property, queryAll } from "lit/decorators.js";

import type { Hass } from "../types.ts";
import { type Dialog, DIALOGS } from "./dialogs.ts";
import "./flow-settings.ts";
import type { FlowSettings } from "./flow-settings.ts";

@customElement("flow-adder")
export class FlowAdder extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ type: Boolean }) narrow = false;
  @queryAll("flow-settings") private _all!: NodeListOf<FlowSettings>;

  /** Return if it worked. After an update of Home Assistant the button can be gone. */
  async open(type: Dialog): Promise<boolean> {
    const place = DIALOGS.indexOf(type);
    return (await this._all[place]?.pressAdd()) ?? false;
  }

  private _added(event: CustomEvent): void {
    this.dispatchEvent(new CustomEvent("configs", { detail: event.detail }));
  }

  protected override render() {
    return DIALOGS.map(
      (type) => html`
        <flow-settings
          .hass=${this.hass}
          .kind=${type}
          .narrow=${this.narrow}
          @configs=${this._added}
        ></flow-settings>
      `
    );
  }

  static override styles = css`
    :host {
      display: none;
    }
  `;
}
