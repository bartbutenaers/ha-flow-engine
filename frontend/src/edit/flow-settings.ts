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
 * Parts of the editor of Home Assistant that we look for. They are not made for others,
 * so they may be gone after an update.
 */
interface RowList extends Element {
  expandAll?(): void;
}
interface Panel extends Element {
  noCollapse?: boolean;
}

/**
 * Home Assistant shows a list with one row here, to open and to drag. There is only one
 * node, and `flow-frame.ts` around it has the title. So only keep the settings and the
 * menu, and put the menu in the top corner of that frame, outside of what scrolls. When
 * this stops working after an update, people see the row again, and everything still works.
 */
const LIST_STYLE = ".buttons, .handle { display: none !important; }";
const ROW_STYLE = `
  [slot="leading-icon"], [slot="header"] { display: none !important; }
  ha-card { position: static !important; border: none !important;
    border-radius: 0 !important; background: none !important; box-shadow: none !important; }
  ha-expansion-panel { position: static !important;
    --expansion-panel-summary-padding: 0 !important; }
`;
const PANEL_STYLE =
  ".top { position: absolute; z-index: 1; top: 10px; right: 8px; }";
/** The frame keeps the settings away from the edge already. */
const EDITOR_STYLE = ".card-content.card { padding: 0 !important; }";

function addStyle(element: Element, rules: string): void {
  const style = document.createElement("style");
  style.textContent = rules;
  element.shadowRoot?.append(style);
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
  /** The row that has our styles now. Home Assistant can replace it by a new one. */
  private _row?: Element;

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("config")) this._value = this.config ? [this.config] : [];
  }

  protected override firstUpdated(): void {
    // The texts of the automation editor are not loaded on other pages.
    void this.hass.loadFragmentTranslation?.("config");
    void this._prepare();
  }

  protected override updated(changed: PropertyValues<this>): void {
    // Another type in the same node gets a new row. Home Assistant draws it after us.
    if (this._row && changed.has("config")) {
      setTimeout(() => void this._prepare(), 50);
    }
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

  /** Open the settings, and leave out what is only for lists. */
  private async _prepare(): Promise<void> {
    if (!this.config) return;
    const part = `ha-automation-${this.kind}-row`;
    const list = await this._find(part);
    const row = list?.shadowRoot!.querySelector(part);
    if (!list || !row) {
      this._missing = !customElements.get("ha-selector");
      return;
    }
    if (row === this._row) return;
    if (!this._row) addStyle(list, LIST_STYLE);
    this._row = row;
    list.expandAll?.();
    // It is drawn a moment later, when the row is new.
    await pause(0);
    const panel = row.shadowRoot?.querySelector<Panel>("ha-expansion-panel");
    if (!panel) return;
    addStyle(row, ROW_STYLE);
    addStyle(panel, PANEL_STYLE);
    const editor = panel.querySelector(`ha-automation-${this.kind}-editor`);
    if (editor) addStyle(editor, EDITOR_STYLE);
    // The settings are always open, so there is no arrow to close them.
    panel.noCollapse = true;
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
