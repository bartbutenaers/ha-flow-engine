/** The Flows item in the sidebar: all flows, or one of them. */

import {
  mdiAlertCircle,
  mdiChevronRight,
  mdiImport,
  mdiMenu,
  mdiPlus,
  mdiRefresh,
  mdiSitemap,
} from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "./flow-import.ts";
import "./flow-view.ts";
import { clock } from "./explain.ts";
import { text, type TextKey } from "./strings.ts";
import type { Flow, FlowList, Hass } from "./types.ts";
import { icon, navigate, outcomeIcon, styles } from "./ui.ts";

/** Not a flow id, because those cannot be followed by another part. */
export const IMPORT_PATH = "-/import";
const NEW_PATH = "-/new";

/** A flow without an id does not exist yet, `flow-view.ts` starts to edit it at once. */
const NEW_FLOW: Flow = {
  flow_id: "",
  entity_id: "",
  alias: "",
  description: null,
  mode: "single",
  nodes: {},
  layout: null,
  last_run: null,
};

@customElement("flow-panel")
export class FlowPanel extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) route?: { prefix: string; path: string };

  @state() private _data?: FlowList;
  @state() private _error?: string;
  /** A flow in the address that is really not there, also after looking again. */
  @state() private _gone?: string;

  private _unsubscribe: Promise<() => void>[] = [];
  private _timer?: ReturnType<typeof setTimeout>;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  private get _base(): string {
    return this.route?.prefix ?? "/flows";
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Home Assistant can take the panel away and put it back.
    if (this.hasUpdated) this._connect();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this._timer);
    for (const done of this._unsubscribe) done.then((stop) => stop()).catch(() => undefined);
    this._unsubscribe = [];
  }

  protected override firstUpdated(): void {
    this._connect();
  }

  private _connect(): void {
    const { connection } = this.hass;
    // Changes often come together, so get them in one go.
    const soon = () => {
      clearTimeout(this._timer);
      this._timer = setTimeout(() => void this._load(), 200);
    };
    this._unsubscribe = [
      connection.subscribeEvents(soon, "flows_reloaded"),
      // The result of the last run is in the list.
      connection.subscribeMessage(soon, { type: "flow/subscribe" }),
    ];
    void this._load();
  }

  private _changed(old: Hass, flow: Flow): boolean {
    return old.states[flow.entity_id] !== this.hass.states[flow.entity_id];
  }

  /** `hass` changes many times a second, most of that is not about flows. */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    if (this._open || changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass");
    return (
      !old ||
      old.language !== this.hass.language ||
      !this._data ||
      this._data.flows.some((flow) => this._changed(old, flow))
    );
  }

  private async _load(): Promise<void> {
    try {
      const data = await this.hass.callWS<FlowList>({ type: "flow/list" });
      // Keep what did not change, so a drawing stays as the person left it.
      const known = new Map(this._data?.flows.map((flow) => [flow.flow_id, flow]));
      for (const flow of data.flows) {
        const old = known.get(flow.flow_id);
        if (old && JSON.stringify(old.nodes) === JSON.stringify(flow.nodes)) {
          flow.nodes = old.nodes;
        }
      }
      this._data = data;
      this._error = undefined;
    } catch (err) {
      this._error = String((err as { message?: string })?.message ?? err);
    }
  }

  /** The id of the flow in the address. */
  private get _open(): string | undefined {
    const id = this.route?.path.split("/")[1];
    return id ? decodeURIComponent(id) : undefined;
  }

  private _find(id: string | undefined): Flow | undefined {
    return this._data?.flows.find((flow) => flow.flow_id === id);
  }

  protected override updated(): void {
    const open = this._open;
    if (!this._data || !open || open === "-" || open === this._gone || this._find(open)) return;
    // It can be one that was just added.
    void this._load().then(() => {
      if (!this._find(open)) this._gone = open;
    });
  }

  protected override render() {
    if (this.route?.path === `/${IMPORT_PATH}`) {
      return html`
        <flow-import .hass=${this.hass} .base=${this._base} .narrow=${this.narrow}></flow-import>
      `;
    }
    const open = this._open;
    const flow = this.route?.path === `/${NEW_PATH}` ? NEW_FLOW : this._find(open);
    if (flow) {
      return html`
        <flow-view
          .hass=${this.hass}
          .flow=${flow}
          .base=${this._base}
          .narrow=${this.narrow}
        ></flow-view>
      `;
    }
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
          @click=${() => navigate(`${this._base}/${NEW_PATH}`)}>
          ${icon(mdiPlus)}
        </button>
        <button class="round" title=${this._text("convert")} aria-label=${this._text("convert")}
          @click=${() => navigate(`${this._base}/${IMPORT_PATH}`)}>
          ${icon(mdiImport)}
        </button>
        <button class="round" title=${this._text("reload")} aria-label=${this._text("reload")}
          @click=${() => void this.hass.callService("flow", "reload")}>
          ${icon(mdiRefresh)}
        </button>
      </header>
      <main>${this._list(open)}</main>
    `;
  }

  private _list(open?: string) {
    if (this._error) {
      return html`<p class="message">${this._text("load_failed", { error: this._error })}</p>`;
    }
    if (!this._data || (open && open !== this._gone)) return html`<p class="message">${this._text("loading")}</p>`;
    const { flows, problems } = this._data;
    return html`
      ${open ? html`<p class="message">${this._text("gone")}</p>` : nothing}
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
    const path = `${this._base}/${encodeURIComponent(flow.flow_id)}`;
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
        height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
        overflow: auto;
        background: var(--primary-background-color, #fafafa);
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
