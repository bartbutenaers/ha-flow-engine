/** One flow: the drawing, its last runs, and what happened at a node. */

import { mdiArrowLeft, mdiClose, mdiGraphOutline, mdiPencil, mdiPlay } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

import { type FlowCanvas, linkText } from "./flow-canvas.ts";
import {
  clock,
  describeNode,
  explainNode,
  explainStep,
  nodeTitle,
  runDuration,
  toYaml,
} from "./explain.ts";
import { portsOf } from "./layout.ts";
import { text, type TextKey } from "./strings.ts";
import type { Connection, Flow, Hass, Run } from "./types.ts";
import { icon, navigate, outcomeIcon, styles } from "./ui.ts";

/** How often to look at a flow that is running. */
const POLL = 1000;

@customElement("flow-view")
export class FlowView extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property() base = "/flows";
  @property({ type: Boolean, reflect: true }) narrow = false;

  @state() private _runs: Run[] = [];
  /** `latest` follows new runs, `none` shows only the flow itself. */
  @state() private _choice = "latest";
  @state() private _node?: string;
  @state() private _start?: string;

  /** The flow as it is being edited, and the one that this started with. */
  @state() private _draft?: Flow;
  @state() private _original?: Flow;
  @state() private _saving = false;
  @state() private _leaving = false;
  @state() private _saveError?: string;
  @query("flow-canvas") private _canvas!: FlowCanvas;

  private _timer?: ReturnType<typeof setTimeout>;
  private _unsubscribe?: Promise<() => void>;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  private get _run(): Run | undefined {
    if (this._choice === "none") return undefined;
    if (this._choice === "latest") return this._runs[0];
    return this._runs.find((run) => run.run_id === this._choice);
  }

  /** `hass` changes many times a second, most of that is not about this flow. */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass");
    const ids = [
      this.flow.entity_id,
      ...Object.values(this.flow.nodes).flatMap((node) => node.config["entity_id"] ?? []),
    ] as string[];
    return (
      !old ||
      old.language !== this.hass.language ||
      old.locale !== this.hass.locale ||
      ids.some((id) => old.states[id] !== this.hass.states[id])
    );
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    const old = changed.get("flow");
    if (changed.has("flow") && old?.flow_id !== this.flow.flow_id) {
      this._runs = [];
      this._choice = "latest";
      this._node = undefined;
      this._start = undefined;
      this._stopEditing();
    }
    // This is what was saved.
    if (changed.has("flow") && this._saved) this._stopEditing();
    if (this._node && !this.flow.nodes[this._node]) this._node = undefined;
    if (this._start && !this.flow.nodes[this._start]) this._start = undefined;

    if (changed.has("flow")) void this._load();
  }

  /** Saved, but the panel still has to get it. */
  private _saved = false;

  private _edit(): void {
    // Fixed places, or everything would move with each connection.
    const layout = this.narrow ? this.flow.layout : this._canvas.places;
    this._original = this._draft = { ...this.flow, layout };
  }

  private _stopEditing(): void {
    this._draft = this._original = this._saveError = undefined;
    this._saving = this._saved = this._leaving = false;
  }

  private get _relinked(): boolean {
    return this._draft?.nodes !== this._original?.nodes;
  }

  private get _dirty(): boolean {
    return this._relinked || this._draft?.layout !== this._original?.layout;
  }

  private _link({ from, port, to }: Connection, add: boolean): void {
    const draft = this._draft!;
    const node = draft.nodes[from]!;
    // A copy, so Cancel can go back to how it was.
    const others = (node.links[port] ?? []).filter((id) => id !== to);
    const links = { ...node.links, [port]: add ? [...others, to] : others };
    this._draft = { ...draft, nodes: { ...draft.nodes, [from]: { ...node, links } } };
  }

  private _cancel(): void {
    // One wrong click must not lose the work.
    if (this._dirty && !this._leaving) this._leaving = true;
    else this._stopEditing();
  }

  private async _save(): Promise<void> {
    if (!this._dirty) {
      this._stopEditing();
      return;
    }
    const { flow_id, nodes } = this._draft!;
    const links = Object.fromEntries(Object.entries(nodes).map(([id, node]) => [id, node.links]));
    this._saving = true;
    this._leaving = false;
    this._saveError = undefined;
    try {
      // On a phone the nodes have other places, that are not kept.
      const layout = this.narrow ? {} : { layout: this._canvas.places };
      await this.hass.callWS({ type: "flow/save", flow_id, links, ...layout });
      this._saved = true;
    } catch (err) {
      this._saving = false;
      this._saveError = String((err as { message?: string })?.message ?? err);
    }
  }

  /** The browser asks if the page may be closed. */
  private _unload = (event: BeforeUnloadEvent): void => {
    if (this._dirty) event.preventDefault();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("beforeunload", this._unload);
    // Home Assistant can take the panel away and put it back.
    if (this.hasUpdated) this._subscribe();
  }

  protected override firstUpdated(): void {
    this._subscribe();
  }

  private _subscribe(): void {
    this._unsubscribe = this.hass.connection.subscribeMessage<{ flow_id: string }>(
      ({ flow_id }) => {
        if (flow_id === this.flow.flow_id) this._soon();
      },
      { type: "flow/subscribe" },
    );
  }

  /** Several runs can start or end at once, get them together. */
  private _soon(delay = 100): void {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => void this._load(), delay);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this._timer);
    window.removeEventListener("beforeunload", this._unload);
    void this._unsubscribe?.then((stop) => stop()).catch(() => undefined);
    this._unsubscribe = undefined;
  }

  private async _load(): Promise<void> {
    clearTimeout(this._timer);
    const flowId = this.flow.flow_id;
    try {
      const runs = await this.hass.callWS<Run[]>({ type: "flow/runs", flow_id: flowId });
      // The person went to another flow in the meantime.
      if (flowId !== this.flow.flow_id) return;
      this._runs = runs;
    } catch {
      // Gone, or no connection. The panel tells that already.
      return;
    }
    // Nodes do not announce that they are done, only whole runs do.
    if (this.isConnected && this._runs.some((run) => !run.finished)) this._soon(POLL);
  }

  private _startFlow(): void {
    const starts = this._starts;
    this._choice = "latest";
    void this.hass.callService(
      "flow",
      "trigger",
      { node: this._start ?? starts[0] },
      { entity_id: this.flow.entity_id },
    );
  }

  private get _starts(): string[] {
    return Object.keys(this.flow.nodes).filter((id) => this.flow.nodes[id]!.type === "trigger");
  }

  private _toggle(event: Event): void {
    const on = (event.target as HTMLInputElement).checked;
    void this.hass.callService("flow", on ? "turn_on" : "turn_off", {}, {
      entity_id: this.flow.entity_id,
    });
  }

  protected override render() {
    const draft = this._draft;
    return html`
      <header>${draft ? this._editHeader(draft) : this._viewHeader()}</header>
      <main>
        <flow-canvas
          .editing=${Boolean(draft)}
          .hass=${this.hass}
          .flow=${draft ?? this.flow}
          .run=${draft ? undefined : this._run}
          .selected=${this._node}
          .narrow=${this.narrow}
          @node-selected=${(event: CustomEvent<string | undefined>) => {
            this._node = event.detail;
          }}
          @node-moved=${({ detail: { id, x, y } }: CustomEvent) => {
            this._draft = { ...draft!, layout: { ...draft!.layout, [id]: [x, y] } };
          }}
          @connected=${(event: CustomEvent<Connection>) => this._link(event.detail, true)}
          @disconnected=${(event: CustomEvent<Connection>) => this._link(event.detail, false)}
        ></flow-canvas>
        <aside>${draft ? this._editAside(draft) : this._viewAside()}</aside>
      </main>
    `;
  }

  /** Changed by somebody else, and saving would undo that. */
  private get _outdated(): boolean {
    return !this._saving && this.flow.nodes !== this._original?.nodes;
  }

  private _editHeader(draft: Flow) {
    return html`
      <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
        ?disabled=${this._saving} @click=${this._cancel}>
        ${icon(mdiClose)}
      </button>
      <h1>${this._text("edit_title", { name: draft.alias })}</h1>
      <button class="main" ?disabled=${this._saving || this._outdated} @click=${this._save}>
        ${this._text("save")}
      </button>
    `;
  }

  private _editAside(draft: Flow) {
    const busy = this._relinked && this._runs.some((run) => !run.finished);
    const error = this._outdated
      ? this._text("edit_changed")
      : this._saveError && this._text("edit_failed", { error: this._saveError });
    return html`
      ${this._leaving
        ? html`
            <section class="card" role="alert">
              <p>${this._text("edit_leave")}</p>
              <div class="start">
                <button class="plain" @click=${this._stopEditing}>${this._text("edit_discard")}</button>
                <button class="main" @click=${() => (this._leaving = false)}>
                  ${this._text("edit_continue")}
                </button>
              </div>
            </section>
          `
        : nothing}
      ${error ? html`<section class="card error" role="alert">${error}</section>` : nothing}
      ${busy ? html`<section class="card" role="status">${this._text("edit_busy")}</section>` : nothing}
      ${this._node ? this._connections(draft, this._node) : nothing}
      <section class="card">
        <p class="hint">${this._text(this.narrow ? "edit_help_phone" : "edit_help")}</p>
        <p class="hint">${this._text("edit_settings")}</p>
        ${this.narrow
          ? nothing
          : html`
              <button class="plain" @click=${this._arrange}>
                ${icon(mdiGraphOutline)} ${this._text("arrange")}
              </button>
            `}
      </section>
    `;
  }

  /** Let the panel choose the places again. */
  private async _arrange(): Promise<void> {
    this._draft = { ...this._draft!, layout: null };
    // The drawing first has to choose the places, then they can be kept.
    await this.updateComplete;
    await this._canvas.updateComplete;
    if (this._draft) this._draft = { ...this._draft, layout: this._canvas.places };
  }

  private _connections(draft: Flow, id: string) {
    const node = draft.nodes[id]!;
    const all = portsOf(node).flatMap((port) =>
      (node.links[port] ?? []).map((to): Connection => ({ from: id, port, to })),
    );
    return html`
      <section class="card">
        <h2>${nodeTitle(id, node)}</h2>
        <h3>${this._text("connections")}</h3>
        ${all.length
          ? all.map((link) => {
              const name = nodeTitle(link.to, draft.nodes[link.to]!);
              const remove = this._text("disconnect", { name });
              return html`
                <div class="connection">
                  <span class="hint">${this._text(linkText(node, link.port))}</span>
                  <span>${name}</span>
                  <button class="round" title=${remove} aria-label=${remove}
                    @click=${() => this._link(link, false)}>
                    ${icon(mdiClose)}
                  </button>
                </div>
              `;
            })
          : html`<p class="hint">${this._text("connections_none")}</p>`}
      </section>
    `;
  }

  private _viewHeader() {
    const flow = this.flow;
    const state = this.hass.states[flow.entity_id]?.state;
    return html`
      <button class="round" title=${this._text("back")} aria-label=${this._text("back")}
        @click=${() => navigate(this.base)}>
        ${icon(mdiArrowLeft)}
      </button>
      <h1>${flow.alias}</h1>
      <button class="round" title=${this._text("edit")} aria-label=${this._text("edit")}
        @click=${this._edit}>
        ${icon(mdiPencil)}
      </button>
      <label class="switch">
        <input type="checkbox" role="switch" .checked=${state === "on"}
          ?disabled=${state !== "on" && state !== "off"}
          aria-label=${this._text("switch", { name: flow.alias })}
          @change=${this._toggle} />
        <span class="track"></span>
      </label>
    `;
  }

  private _viewAside() {
    const flow = this.flow;
    const state = this.hass.states[flow.entity_id]?.state;
    const starts = this._starts;
    return html`
      ${this._node ? this._details(this._node) : nothing}
      <section class="card">
        <div class="start">
          ${starts.length > 1
            ? html`
                <select aria-label=${this._text("start_from")}
                  @change=${(event: Event) => {
                    this._start = (event.target as HTMLSelectElement).value;
                  }}>
                  ${starts.map(
                    (id) => html`
                      <option value=${id} ?selected=${id === this._start}>
                        ${nodeTitle(id, flow.nodes[id]!)}
                      </option>
                    `,
                  )}
                </select>
              `
            : nothing}
          <button class="main" ?disabled=${state === "unavailable"} @click=${this._startFlow}>
            ${icon(mdiPlay)} ${this._text("start")}
          </button>
        </div>
        <h2>${this._text("runs")}</h2>
        ${this._runs.length
          ? html`
              <div class="runs">${this._runs.map((run) => this._runRow(run))}</div>
              <p class="hint">${this._text(this._node ? "runs_help" : "pick_node")}</p>
            `
          : html`<p class="hint">${this._text("no_runs")}</p>`}
      </section>
    `;
  }

  private _runRow(run: Run) {
    const chosen = this._run === run;
    const latest = run === this._runs[0];
    return html`
      <button class="run" aria-pressed=${chosen ? "true" : "false"}
        @click=${() => {
          this._choice = chosen ? "none" : latest ? "latest" : run.run_id;
        }}>
        <span class="outcome-${run.outcome}">${icon(outcomeIcon[run.outcome])}</span>
        <span class="when">${clock(this.hass, run.started, true)}</span>
        <span class="how">
          ${this._text(`run_${run.outcome}` as TextKey)}
          ${runDuration(this.hass, run) ? html`· ${runDuration(this.hass, run)}` : nothing}
        </span>
        ${run.error ? html`<span class="error">${run.error}</span>` : nothing}
      </button>
    `;
  }

  private _details(id: string) {
    const node = this.flow.nodes[id]!;
    const run = this._run;
    const steps = run?.steps.filter((step) => step.node === id) ?? [];
    const visits = run?.visits[id] ?? 0;
    // Home Assistant leaves the path of the node itself empty.
    const details = Object.fromEntries(
      Object.entries(steps.at(-1)?.details ?? {}).map(([path, item]) => [path || id, item]),
    );
    return html`
      <section class="card">
        <h2>${nodeTitle(id, node)}</h2>
        <p class="hint">
          ${this._text(`type_${node.type}`)}${node.enabled ? "" : ` · ${this._text("disabled")}`}
          ${describeNode(this.hass, node) ? html`· ${describeNode(this.hass, node)}` : nothing}
        </p>
        ${run ? html`<p class="happened">${explainNode(this.hass, id, node, run)}</p>` : nothing}
        ${visits > 1
          ? html`
              <p class="hint">${this._text("times", { count: visits })}. ${this._text("last_visits")}:</p>
              <ul>
                ${steps.slice(-5).reverse().map(
                  (step) => html`
                    <li>${clock(this.hass, step.started)} · ${explainStep(this.hass, node, step)}</li>
                  `,
                )}
              </ul>
            `
          : nothing}
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${toYaml({ [id]: node.config })}</pre>
          ${Object.keys(details).length
            ? html`<h3>${this._text("measured")}</h3><pre>${toYaml(details)}</pre>`
            : nothing}
        </details>
      </section>
    `;
  }

  static override styles = [
    styles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
      }
      header {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: var(--header-height, 56px);
        padding: 0 16px 0 4px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      h1 {
        flex: 1;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 20px;
        font-weight: 400;
      }
      main {
        flex: 1;
        display: flex;
        min-height: 0;
      }
      flow-canvas {
        flex: 1;
        min-width: 0;
      }
      aside {
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 340px;
        padding: 12px;
        overflow-y: auto;
        border-left: 1px solid var(--line);
        background: var(--primary-background-color, #fafafa);
      }
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) flow-canvas {
        flex: 3;
        min-height: 0;
      }
      :host([narrow]) aside {
        flex: 2;
        width: auto;
        min-height: 0;
        border-left: none;
        border-top: 1px solid var(--line);
      }
      section {
        flex: none;
        padding: 12px 16px;
      }
      h2 {
        margin: 0 0 4px;
        overflow-wrap: anywhere;
        font-size: 16px;
        font-weight: 500;
      }
      h3 {
        margin: 12px 0 4px;
        font-size: 13px;
        font-weight: 500;
      }
      p {
        margin: 4px 0;
      }
      .hint {
        overflow-wrap: anywhere;
        color: var(--quiet);
      }
      .happened {
        overflow-wrap: anywhere;
        font-size: 16px;
      }
      ul {
        margin: 4px 0;
        padding-left: 18px;
      }
      .start {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
      }
      select {
        flex: 1;
        min-width: 0;
        min-height: 44px;
        padding: 0 8px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--card);
      }
      .main {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 44px;
        border: none;
        border-radius: 22px;
        background: var(--busy);
        color: var(--text-primary-color, #fff);
        font-weight: 500;
      }
      header .main {
        flex: none;
        padding: 0 20px;
      }
      .plain {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 44px;
        padding: 0 16px;
        border: 1px solid var(--line);
        border-radius: 22px;
        background: none;
        font-weight: 500;
      }
      section > .plain {
        width: 100%;
        margin-top: 8px;
      }
      section.error {
        color: var(--bad);
        overflow-wrap: anywhere;
      }
      .connection {
        display: grid;
        grid-template-columns: 64px 1fr auto;
        align-items: center;
        margin-right: -10px;
        overflow-wrap: anywhere;
      }
      .main:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .runs {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: 0 -8px;
      }
      .run {
        display: grid;
        grid-template-columns: auto auto 1fr;
        align-items: center;
        gap: 0 8px;
        min-height: 44px;
        padding: 4px 8px;
        border: none;
        border-radius: 8px;
        background: none;
        text-align: left;
      }
      .run:hover {
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
      }
      .run[aria-pressed="true"] {
        background: color-mix(in srgb, var(--busy) 16%, transparent);
      }
      .run > span:first-child {
        display: grid;
      }
      .when {
        font-variant-numeric: tabular-nums;
      }
      .how {
        color: var(--quiet);
      }
      .error {
        grid-column: 2 / -1;
        overflow-wrap: anywhere;
        color: var(--bad);
      }
      summary {
        display: flex;
        align-items: center;
        min-height: 44px;
        color: var(--busy);
        cursor: pointer;
      }
      pre {
        max-height: 260px;
        margin: 0;
        padding: 8px;
        overflow: auto;
        border-radius: 8px;
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
        font-size: 12px;
      }
    `,
  ];
}
