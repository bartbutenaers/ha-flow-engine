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
 * node, so make it look like the sidebar of the automation editor: with a title, and
 * without what is only for lists. When this stops working after an update, people see the
 * row again, and everything still works.
 */
const LIST_STYLE = ".buttons, .handle { display: none !important; }";
const ROW_STYLE = `
  [slot="leading-icon"], [slot="header"]:not(.heading) { display: none !important; }
  ha-expansion-panel { --expansion-panel-summary-padding: 8px 4px 8px 16px !important; }
  /* Home Assistant forgets this for triggers, so the fields touch the edge. */
  ha-automation-trigger-editor { display: block; padding: 4px 16px 16px; }
  .heading { line-height: 1.4; }
  .heading strong { display: block; font-size: 20px; font-weight: 500; line-height: 1.2; }
  .heading span { font-size: 14px; font-weight: 400; color: var(--secondary-text-color); }
`;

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
  /** Above the settings, see `title.ts`. */
  @property() heading = "";
  @property() subheading = "";

  @state() private _missing = false;
  @query("ha-selector") private _selector?: Element | null;
  private _value: Settings[] = [];
  /** The row that looks like a sidebar now. Home Assistant can replace it by a new one. */
  private _row?: Element;
  /** Our title in that row. */
  private _title = document.createElement("div");

  constructor() {
    super();
    this._title.className = "heading";
    this._title.slot = "header";
    this._title.append(
      document.createElement("strong"),
      document.createElement("span")
    );
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("config")) this._value = this.config ? [this.config] : [];
  }

  protected override firstUpdated(): void {
    // The texts of the automation editor are not loaded on other pages.
    void this.hass.loadFragmentTranslation?.("config");
    void this._prepare();
  }

  protected override updated(changed: PropertyValues<this>): void {
    const [title, below] = this._title.children;
    title!.textContent = this.heading;
    below!.textContent = this.subheading;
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

  /** Open the settings, and make the row look like a sidebar. */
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
    panel.append(this._title);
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
