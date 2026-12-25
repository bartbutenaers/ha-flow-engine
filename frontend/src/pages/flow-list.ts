/** All flows, and what is wrong with the ones that do not work. */

import {
  mdiAlertCircle,
  mdiChevronRight,
  mdiImport,
  mdiMenu,
  mdiPlus,
  mdiRefresh,
  mdiSitemap,
} from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

import { clock } from "../format.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Flow, FlowList, Hass } from "../types.ts";
import { icon, outcomeIcon } from "../ui/icons.ts";
import { navigate } from "../ui/navigate.ts";
import { styles } from "../ui/styles.ts";

/** Not a flow id, because those cannot be followed by another part. */
export const PATHS = { new: "-/new", import: "-/import" };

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

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  protected override render() {
    return html`
      <header>
        <button class="round menu" aria-label="Menu"
          @click=${() =>
            this.dispatchEvent(
              new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }),
            )}>
          ${icon(mdiMenu)}
        </button>
        <h1>${this._text("flows")}</h1>
        <button class="round" title=${this._text("new_flow")} aria-label=${this._text("new_flow")}
          @click=${() => navigate(`${this.base}/${PATHS.new}`)}>
          ${icon(mdiPlus)}
        </button>
        <button class="round" title=${this._text("convert")} aria-label=${this._text("convert")}
          @click=${() => navigate(`${this.base}/${PATHS.import}`)}>
          ${icon(mdiImport)}
        </button>
        <button class="round" title=${this._text("reload")} aria-label=${this._text("reload")}
          @click=${() => void this.hass.callService("flow", "reload")}>
          ${icon(mdiRefresh)}
        </button>
      </header>
      <main>${this._list()}</main>
    `;
  }

  private _list() {
    if (this.error) {
      return html`<p class="message">${this._text("load_failed", { error: this.error })}</p>`;
    }
    if (!this.data || this.searching) return html`<p class="message">${this._text("loading")}</p>`;
    const { flows, problems } = this.data;
    return html`
      ${this.gone ? html`<p class="message">${this._text("gone")}</p>` : nothing}
      ${problems.map(
        (problem) => html`
          <div class="card problem" role="alert">
            <span class="outcome-error">${icon(mdiAlertCircle)}</span>
            <div>
              <strong>${this._text("problem", { name: problem.name })}</strong>
              <div>${problem.error}</div>
            </div>
          </div>
        `,
      )}
      ${flows.length
        ? html`<div class="card list">${flows.map((flow) => this._row(flow))}</div>`
        : html`
            <div class="empty">
              ${icon(mdiSitemap)}
              <h2>${this._text("no_flows")}</h2>
              <p>${this._text("no_flows_help")}</p>
            </div>
          `}
    `;
  }

  private _row(flow: Flow) {
    const path = `${this.base}/${encodeURIComponent(flow.flow_id)}`;
    const current = this.hass.states[flow.entity_id]?.state;
    const run = flow.last_run;
    return html`
      <div class="row">
        <a href=${path}
          @click=${(event: MouseEvent) => {
            // These open a new tab, leave that to the browser.
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            navigate(path);
          }}>
          <span class="outcome-${run?.outcome ?? "no"}">
            ${icon(run ? outcomeIcon[run.outcome] : mdiSitemap)}
          </span>
          <span class="words">
            <span class="name">${flow.alias}</span>
            <span class="sub">
              ${current === "unavailable" ? `${this._text("unavailable")} · ` : nothing}
              ${run
                ? `${this._text(`run_${run.outcome}` as TextKey)} · ${clock(this.hass, run.started, true)}`
                : this._text("never_run")}
            </span>
          </span>
          ${icon(mdiChevronRight)}
        </a>
        <label class="switch">
          <input type="checkbox" role="switch" .checked=${current === "on"}
            ?disabled=${current !== "on" && current !== "off"}
            aria-label=${this._text("switch", { name: flow.alias })}
            @change=${(event: Event) =>
              void this.hass.callService(
                "flow",
                (event.target as HTMLInputElement).checked ? "turn_on" : "turn_off",
                {},
                { entity_id: flow.entity_id },
              )} />
          <span class="track"></span>
        </label>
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
        padding: 12px 8px 12px 16px;
        color: inherit;
        text-decoration: none;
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
