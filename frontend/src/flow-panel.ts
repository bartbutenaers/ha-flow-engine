/** The Flows item in the sidebar: all flows, or one of them. */

import { css, html, LitElement, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { errorText } from "./format.ts";
import "./pages/flow-import.ts";
import "./pages/flow-list.ts";
import { PATHS } from "./pages/flow-list.ts";
import "./pages/flow-view.ts";
import type { Flow, FlowList, Hass } from "./types.ts";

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
      this._error = errorText(err);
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
    if (this.route?.path === `/${PATHS.import}`) {
      return html`
        <flow-import .hass=${this.hass} .base=${this._base} .narrow=${this.narrow}></flow-import>
      `;
    }
    const open = this._open;
    const flow = this.route?.path === `/${PATHS.new}` ? NEW_FLOW : this._find(open);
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
      <flow-list
        .hass=${this.hass}
        .data=${this._data}
        .error=${this._error}
        .base=${this._base}
        .narrow=${this.narrow}
        .searching=${Boolean(open) && open !== this._gone}
        .gone=${Boolean(open) && open === this._gone}
      ></flow-list>
    `;
  }

  static override styles = css`
    :host {
      display: block;
      height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
      overflow: auto;
      background: var(--primary-background-color, #fafafa);
    }
  `;
}
