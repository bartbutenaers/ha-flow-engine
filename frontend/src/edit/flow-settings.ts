/**
 * The settings of a node, or a button to add one.
 *
 * This is the editor of Home Assistant itself, the one that blueprints use too. So
 * people see what they know, and new triggers and actions work here at once.
 */

import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

import { text } from "../strings/index.ts";
import type { Hass, Settings } from "../types.ts";
import type { Dialog } from "./dialogs.ts";

/** The button of Home Assistant to add one more. */
const ADD = ".buttons ha-button";
const TRIES = 60;
const pause = (time: number) =>
  new Promise((done) => {
    setTimeout(done, time);
  });

/**
 * A part of the editor of Home Assistant that we look for. It is not made for others,
 * so it may be gone after an update.
 */
interface RowList extends Element {
  expandAll?(): void;
}

@customElement("flow-settings")
export class FlowSettings extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property() kind: Dialog = "action";
  /** Nothing means: only show the button to add one. */
  @property({ attribute: false }) config?: Settings;
  @property({ type: Boolean }) narrow = false;

  @state() private _missing = false;
  @query("ha-selector") private _selector?: Element | null;
  private _value: Settings[] = [];

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("config")) this._value = this.config ? [this.config] : [];
  }

  protected override firstUpdated(): void {
    // The texts of the automation editor are not loaded on other pages.
    void this.hass.loadFragmentTranslation?.("config");
    void this._prepare();
  }

  /** Look for the list of Home Assistant, which is loaded when it is needed. */
  private async _find(part: string): Promise<RowList | undefined> {
    for (let count = 0; count < TRIES && this.isConnected; count++) {
      const list = this._selector?.shadowRoot
        ?.querySelector(`ha-selector-${this.kind}`)
        ?.shadowRoot?.querySelector<RowList>(`ha-automation-${this.kind}`);
      if (list?.shadowRoot?.querySelector(part)) return list;
      // eslint-disable-next-line no-await-in-loop -- it waits for something to appear
      await pause(50);
    }
    return undefined;
  }

  /**
   * Open the settings, and hide the button for a second one in the same node.
   *
   * This looks inside Home Assistant, which can change. Then people only have to
   * open it themselves.
   */
  private async _prepare(): Promise<void> {
    if (!this.config) return;
    const list = await this._find(`ha-automation-${this.kind}-row`);
    if (list) {
      const style = document.createElement("style");
      style.textContent = ".buttons { display: none !important; }";
      list.shadowRoot!.append(style);
      list.expandAll?.();
    } else this._missing = !customElements.get("ha-selector");
  }

  /** Press the button to add one, see `flow-adder.ts`. Return if it was there. */
  async pressAdd(): Promise<boolean> {
    const list = await this._find(ADD);
    list?.shadowRoot!.querySelector<HTMLElement>(ADD)!.click();
    return Boolean(list);
  }

  private _changed(event: CustomEvent<{ value?: Settings[] }>): void {
    event.stopPropagation();
    const detail = event.detail.value ?? [];
    this.dispatchEvent(new CustomEvent("configs", { detail }));
  }

  protected override render() {
    if (this._missing) {
      return this.config
        ? html`<p>${text(this.hass.language, "edit_no_settings")}</p>`
        : nothing;
    }
    return html`
      <ha-selector
        .hass=${this.hass}
        .narrow=${this.narrow}
        .selector=${{ [this.kind]: {} }}
        .value=${this._value}
        @value-changed=${this._changed}
      ></ha-selector>
    `;
  }

  static override styles = css`
    :host {
      display: block;
    }
  `;
}
