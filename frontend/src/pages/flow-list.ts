/** All flows, and what is wrong with the ones that do not work. */

import { mdiAlertCircle, mdiChevronRight, mdiMenu, mdiSitemap } from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "../actions/flow-actions.ts";
import { clock, errorText } from "../format.ts";
import { LIST_ACTIONS } from "./list-actions/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Flow, FlowList, Hass } from "../types.ts";
import { flowSwitch } from "../ui/flow-switch.ts";
import { icon, outcomeIcon } from "../ui/icons.ts";
import { navigate } from "../ui/navigate.ts";
import { styles } from "../ui/styles.ts";

@customElement("flow-list")
export class FlowListPage extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) data?: FlowList;
  @property() error?: string;
  @property() base = "/flows";
  @property({ type: Boolean, reflect: true }) narrow = false;
  /** Still looking for the flow in the address. */
  @property({ type: Boolean }) searching = false;
  /** The flow in the address is not there. */
  @property({ type: Boolean }) gone = false;

  /** The ids of the flows to open together. */
  @state() ticked: string[] = [];

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  private _menu(): void {
    this.dispatchEvent(
      new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true })
    );
  }

  protected override render() {
    return html`
      <header>
        <button class="round menu" aria-label="Menu" @click=${this._menu}>
          ${icon(mdiMenu)}
        </button>
        <h1>${this._text("flows")}</h1>
        <flow-actions
          .language=${this.hass.language}
          .groups=${LIST_ACTIONS}
          .context=${this}
        >
        </flow-actions>
      </header>
      <main>${this._list()}</main>
    `;
  }

  private _list() {
    if (this.error) {
      return html`<p class="message">
        ${this._text("load_failed", { error: this.error })}
      </p>`;
    }
    if (!this.data || this.searching) {
      return html`<p class="message">${this._text("loading")}</p>`;
    }
    const { flows, problems } = this.data;
    return html`
      ${this.gone ? html`<p class="message">${this._text("gone")}</p>` : nothing}
      ${problems.map(
        (problem) => html`
          <div class="card problem" role="alert">
            <span class="outcome-error">${icon(mdiAlertCircle)}</span>
            <div>
              <strong>${this._text("problem", { name: problem.name })}</strong>
              <div>${errorText(problem.error, this.hass)}</div>
            </div>
          </div>
        `
      )}
      ${
        flows.length
          ? html`<div class="card list">
              ${flows.map((flow) => this._row(flow))}
            </div>`
          : html`
              <div class="empty">
                ${icon(mdiSitemap)}
                <h2>${this._text("no_flows")}</h2>
                <p>${this._text("no_flows_help")}</p>
              </div>
            `
      }
    `;
  }

  private _row(flow: Flow) {
    const path = `${this.base}/${encodeURIComponent(flow.flow_id)}`;
    const current = this.hass.states[flow.entity_id]?.state;
    const run = flow.last_run;
    const open = (event: MouseEvent) => {
      // These open a new tab, leave that to the browser.
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      navigate(path);
    };
    const tick = (event: Event) => {
      const others = this.ticked.filter((id) => id !== flow.flow_id);
      const { checked } = event.target as HTMLInputElement;
      this.ticked = checked ? [...others, flow.flow_id] : others;
    };
    const label = this._text("tick", { name: flow.alias });
    return html`
      <div class="row">
        <label class="tick" title=${label}>
          <input
            type="checkbox"
            .checked=${this.ticked.includes(flow.flow_id)}
            aria-label=${label}
            @change=${tick}
          />
        </label>
        <a href=${path} @click=${open}>
          <span class="outcome-${run?.outcome ?? "no"}">
            ${icon(run ? outcomeIcon[run.outcome] : mdiSitemap)}
          </span>
          <span class="words">
            <span class="name">${flow.alias}</span>
            <span class="sub">
              ${current === "unavailable" ? `${this._text("unavailable")} · ` : nothing}
              ${
                run
                  ? `${this._text(`run_${run.outcome}` as TextKey)} · ${clock(this.hass, run.started, true)}`
                  : this._text("never_run")
              }
            </span>
          </span>
          ${icon(mdiChevronRight)}
        </a>
        ${flowSwitch(this.hass, flow)}
      </div>
    `;
  }

  static override styles = [
    styles,
    css`
      :host {
        display: block;
      }
      header {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        min-height: var(--header-height, 56px);
        padding: 0 8px 0 16px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      .menu {
        display: none;
      }
      :host([narrow]) .menu {
        display: grid;
      }
      :host([narrow]) header {
        padding-left: 4px;
      }
      h1 {
        flex: 1;
        margin: 0;
        font-size: 20px;
        font-weight: 400;
      }
      main {
        max-width: 760px;
        margin: 0 auto;
        padding: 16px;
      }
      .message {
        margin: 0 0 16px;
        text-align: center;
      }
      .problem {
        display: flex;
        gap: 12px;
        margin-bottom: 12px;
        padding: 12px 16px;
        overflow-wrap: anywhere;
      }
      .list {
        overflow: hidden;
      }
      .row {
        display: flex;
        align-items: center;
        padding-right: 16px;
      }
      .row + .row {
        border-top: 1px solid var(--line);
      }
      a {
        display: flex;
        flex: 1;
        align-items: center;
        gap: 16px;
        min-width: 0;
        padding: 12px 8px 12px 4px;
        color: inherit;
        text-decoration: none;
      }
      .tick {
        display: grid;
        place-items: center;
        flex: none;
        width: 48px;
        min-height: 48px;
        cursor: pointer;
      }
      .tick input {
        width: 18px;
        height: 18px;
        accent-color: var(--busy);
      }
      a:hover {
        background: color-mix(in srgb, var(--quiet) 8%, transparent);
      }
      a > span:first-child {
        display: grid;
      }
      a > .icon {
        color: var(--quiet);
      }
      .words {
        flex: 1;
        min-width: 0;
      }
      .name,
      .sub {
        display: block;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .name {
        font-size: 16px;
      }
      .sub {
        color: var(--quiet);
      }
      .empty {
        padding: 48px 16px;
        text-align: center;
        color: var(--quiet);
      }
      .empty .icon {
        width: 48px;
        height: 48px;
      }
      h2 {
        margin: 8px 0;
        color: var(--primary-text-color, #212121);
        font-size: 18px;
        font-weight: 500;
      }
    `,
  ];
}
