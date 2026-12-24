/** One flow: the drawing, its last runs, and what happened at a node. */

import { mdiArrowLeft, mdiPlay } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "./flow-canvas.ts";
import {
  clock,
  describeNode,
  explainNode,
  explainStep,
  nodeTitle,
  runDuration,
  toYaml,
} from "./explain.ts";
import { text, type TextKey } from "./strings.ts";
import type { Flow, Hass, Run } from "./types.ts";
import { icon, navigate, outcomeIcon, styles } from "./ui.ts";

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
    }
    if (this._node && !this.flow.nodes[this._node]) this._node = undefined;
    if (this._start && !this.flow.nodes[this._start]) this._start = undefined;

    if (changed.has("flow")) void this._load();
  }

  override connectedCallback(): void {
    super.connectedCallback();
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
    void this._unsubscribe?.then((stop) => stop()).catch(() => undefined);
    this._unsubscribe = undefined;
  }

  private async _load(): Promise<void> {
    clearTimeout(this._timer);
    const flowId = this.flow.flow_id;
    try {
      const runs = await this.hass.callWS<Run[]>({ type: "flow/runs", flow_id: flowId });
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
    const flow = this.flow;
    const state = this.hass.states[flow.entity_id]?.state;
    const starts = this._starts;
    return html`
      <header>
        <button class="round" title=${this._text("back")} aria-label=${this._text("back")}
          @click=${() => navigate(this.base)}>
          ${icon(mdiArrowLeft)}
        </button>
        <h1>${flow.alias}</h1>
        <label class="switch">
          <input type="checkbox" role="switch" .checked=${state === "on"}
            ?disabled=${state !== "on" && state !== "off"}
            aria-label=${this._text("switch", { name: flow.alias })}
            @change=${this._toggle} />
          <span class="track"></span>
        </label>
      </header>
      <main>
        <flow-canvas
          .hass=${this.hass}
          .flow=${flow}
          .run=${this._run}
          .selected=${this._node}
          .narrow=${this.narrow}
          @node-selected=${(event: CustomEvent<string | undefined>) => {
            this._node = event.detail;
          }}
        ></flow-canvas>
        <aside>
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
        </aside>
      </main>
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
