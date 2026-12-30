/** The Flows item in the sidebar: all flows, or one of them. */

import { css, LitElement, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { errorText } from "./format.ts";
import { PAGES } from "./pages/index.ts";
import type { PageContext } from "./pages/page.ts";
import type { Flow, FlowList, Hass } from "./types.ts";
import { debug, debugWhen } from "./ui/debug.ts";
import { followDescriptions } from "./values/descriptions.ts";

@customElement("flow-panel")
export class FlowPanel extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) route?: { prefix: string; path: string };

  @state() private _data?: FlowList;
  @state() private _error?: string;
  /**
   * The id of a flow that is in the address but does not exist. Only filled in after
   * loading the list once more, because the flow can be brand new.
   */
  @state() private _gone?: string;

  private _unsubscribe: Promise<() => void>[] = [];
  private _timer?: ReturnType<typeof setTimeout>;

  private get _base(): string {
    return this.route?.prefix ?? "/flows";
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Home Assistant takes the panel away when somebody goes to another page, and can
    // put the same one back later.
    if (this.hasUpdated) this._connect();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this._timer);
    for (const done of this._unsubscribe) {
      done.then((stop) => stop()).catch(() => undefined);
    }
    this._unsubscribe = [];
  }

  protected override firstUpdated(): void {
    debugWhen(() => Boolean(this.hass.debugConnection));
    this._connect();
  }

  private _connect(): void {
    const { connection } = this.hass;
    // Several flows often change at the same moment. Wait a little, and load the list
    // only once.
    const soon = () => {
      clearTimeout(this._timer);
      this._timer = setTimeout(() => void this._load(), 200);
    };
    this._unsubscribe = [
      connection.subscribeEvents(soon, "flows_reloaded"),
      // The list also shows how the last run of every flow went, so load it again after
      // a run.
      connection.subscribeMessage(soon, { type: "flow/subscribe" }),
      ...followDescriptions(this.hass),
    ];
    // The texts of our errors, that `errorText` uses. Home Assistant does not load them
    // by itself on this page.
    void this.hass.loadBackendTranslation?.("exceptions");
    // What the automation editor calls the older ones, such as "State".
    void this.hass.loadFragmentTranslation?.("config");
    // The names of actions, triggers and conditions, and of their fields.
    for (const part of [
      "services",
      "triggers",
      "conditions",
      "device_automation",
      "selector",
    ]) {
      void this.hass.loadBackendTranslation?.(part);
    }
    void this._load();
  }

  private _changed(old: Hass, flow: Flow): boolean {
    return old.states[flow.entity_id] !== this.hass.states[flow.entity_id];
  }

  /**
   * Home Assistant gives a new `hass` many times a second, for every change in the
   * house. Only draw again when one of our flows changed.
   */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    if (this._open || changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass");
    return (
      !old ||
      old.localize !== this.hass.localize ||
      old.language !== this.hass.language ||
      !this._data ||
      this._data.flows.some((flow) => this._changed(old, flow))
    );
  }

  private async _load(): Promise<void> {
    try {
      const data = await this.hass.callWS<FlowList>({ type: "flow/list" });
      // Keep the old nodes when they did not change. By that the drawing knows that it
      // can stay as it is, with the zoom that somebody chose.
      const known = new Map(
        this._data?.flows.map((flow) => [flow.flow_id, flow])
      );
      for (const flow of data.flows) {
        const old = known.get(flow.flow_id);
        if (old && JSON.stringify(old.nodes) === JSON.stringify(flow.nodes)) {
          flow.nodes = old.nodes;
        }
      }
      this._data = data;
      this._error = undefined;
    } catch (err) {
      debug("the flows cannot be loaded", err);
      this._error = errorText(err, this.hass);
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
    if (
      !this._data ||
      !open ||
      open === "-" ||
      open === this._gone ||
      this._find(open)
    ) {
      return;
    }
    // The flow was perhaps added a moment ago, and our list is older. Look again before
    // saying that it does not exist.
    void this._load().then(() => {
      if (this._find(open)) return;
      debug(`there is no flow "${open}"`);
      this._gone = open;
    });
  }

  protected override render() {
    const open = this._open;
    const context: PageContext = {
      hass: this.hass,
      narrow: this.narrow,
      base: this._base,
      path: this.route?.path ?? "",
      flow: this._find(open),
      data: this._data,
      error: this._error,
      searching: Boolean(open) && open !== this._gone,
      gone: Boolean(open) && open === this._gone,
    };
    return PAGES.find((page) => page.shows(context))!.render(context);
  }

  static override styles = css`
    :host {
      display: block;
      height: calc(
        100dvh - var(--safe-area-inset-top, 0px) - var(
            --safe-area-inset-bottom,
            0px
          )
      );
      overflow: auto;
      background: var(--primary-background-color, #fafafa);
    }
  `;
}
