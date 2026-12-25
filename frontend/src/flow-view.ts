/** One flow: the drawing, its last runs, and what happened at a node. */

import {
  mdiArrowLeft,
  mdiCallMerge,
  mdiClose,
  mdiDelete,
  mdiGraphOutline,
  mdiPencil,
  mdiPlay,
  mdiRepeat,
  mdiUndo,
} from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";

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
import "./flow-properties.ts";
import "./flow-settings.ts";
import type { Kind } from "./flow-settings.ts";
import { portsOf } from "./layout.ts";
import { addNode, changeNode, removeNode, treeKey } from "./nodes.ts";
import { text, type TextKey } from "./strings.ts";
import type { Connection, Flow, FlowConfig, FlowNodes, Hass, Run, Settings } from "./types.ts";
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
  @state() private _history: Flow[] = [];
  @state() private _saving = false;
  @state() private _leaving = false;
  @state() private _deleting = false;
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
    // The settings of a node can show any entity.
    if (this._draft || changed.size > 1 || !changed.has("hass")) return true;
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
      if (!this.flow.flow_id) this._begin();
    }
    // This is what was saved.
    if (changed.has("flow") && this._saved) this._stopEditing();
    if (this._node && !(this._draft ?? this.flow).nodes[this._node]) this._node = undefined;
    if (this._start && !this.flow.nodes[this._start]) this._start = undefined;

    if (changed.has("flow")) void this._load();
  }

  /** Saved, but the panel still has to get it. */
  private _saved = false;

  /** By this the integration knows if somebody else changed the flow. */
  private _version = "";
  /** What the last change was about, see `_change`. */
  private _subject?: string;
  /** The nodes in the panel when this started, to notice other changes. */
  private _shown?: FlowNodes;

  /** Start with an empty flow. */
  private _begin(): void {
    const alias = this._text("new_flow");
    const layout = this.narrow ? null : {};
    this._shown = this.flow.nodes;
    this._original = this._draft = { ...this.flow, alias, layout, properties: { alias } };
  }

  private async _edit(): Promise<void> {
    const { flow } = this;
    try {
      const { flow_id } = flow;
      const full = await this.hass.callWS<FlowConfig>({ type: "flow/config", flow_id });
      if (this.flow.nodes !== flow.nodes) return;
      const nodes = Object.fromEntries(
        Object.entries(flow.nodes).map(([id, node]) => [id, { ...node, config: full.nodes[id]! }]),
      );
      // Fixed places, or everything would move with each connection.
      const layout = this.narrow ? flow.layout : this._canvas.places;
      this._version = full.version;
      this._shown = flow.nodes;
      const { properties } = full;
      this._original = this._draft = { ...flow, nodes, layout, properties };
    } catch (err) {
      this._saveError = String((err as { message?: string })?.message ?? err);
    }
  }

  /** Change the draft. Changes in a row about the same thing are undone together. */
  private _change(draft: Flow, subject?: string): void {
    if (!subject || subject !== this._subject) this._history = [...this._history, this._draft!];
    this._subject = subject;
    this._saveError = undefined;
    this._draft = draft;
  }

  private _undo(): void {
    this._draft = this._history.at(-1) ?? this._draft;
    this._history = this._history.slice(0, -1);
    this._subject = undefined;
  }

  private _add(configs: Settings[], behind = this._node): void {
    for (const config of configs) {
      const tree = treeKey(config);
      this._saveError = tree && this._text("edit_tree", { name: tree });
      if (tree) return;
      const { flow, id } = addNode(this._draft!, config, behind);
      this._change(flow);
      this._node = behind = id;
    }
    void this.updateComplete.then(async () => {
      await this._canvas.updateComplete;
      if (this._node) this._canvas.show(this._node);
    });
  }

  /** The editor of Home Assistant can also copy a node, or remove it. */
  private _set(id: string, [config, ...copies]: Settings[]): void {
    if (!config) {
      this._change(removeNode(this._draft!, id));
      return;
    }
    this._change(changeNode(this._draft!, id, config), `settings ${id}`);
    if (copies.length) this._add(copies, id);
  }

  private _stopEditing(): void {
    this._draft = this._original = this._saveError = this._shown = undefined;
    this._history = [];
    this._subject = undefined;
    this._saving = this._saved = this._leaving = this._deleting = false;
  }

  private get _rebuilt(): boolean {
    const [now, old] = [this._draft, this._original];
    return now?.nodes !== old?.nodes || now?.properties !== old?.properties;
  }

  private get _dirty(): boolean {
    return this._rebuilt || this._draft?.layout !== this._original?.layout;
  }

  private _link({ from, port, to }: Connection, add: boolean): void {
    const draft = this._draft!;
    const node = draft.nodes[from]!;
    // A copy, so Cancel can go back to how it was.
    const others = (node.links[port] ?? []).filter((id) => id !== to);
    const links = { ...node.links, [port]: add ? [...others, to] : others };
    this._change({ ...draft, nodes: { ...draft.nodes, [from]: { ...node, links } } });
  }

  private _cancel(): void {
    // One wrong click must not lose the work.
    if (this._dirty && !this._leaving) this._leaving = true;
    else this._leave();
  }

  private _leave(): void {
    if (this.flow.flow_id) this._stopEditing();
    else navigate(this.base);
  }

  private async _delete(): Promise<void> {
    this._saving = true;
    this._deleting = false;
    try {
      const { flow_id } = this.flow;
      await this.hass.callWS({ type: "flow/delete", flow_id, version: this._version });
      navigate(this.base, true);
    } catch (err) {
      this._saving = false;
      const error = String((err as { message?: string })?.message ?? err);
      this._saveError = this._text("delete_failed", { error });
    }
  }

  private async _save(): Promise<void> {
    if (this.flow.flow_id && !this._dirty) {
      this._stopEditing();
      return;
    }
    if (!Object.values(this._draft!.nodes).some((node) => node.type === "trigger")) {
      this._saveError = this._text("new_flow_help");
      return;
    }
    const { flow_id, layout, properties } = this._draft!;
    const old = this._original!;
    const nodes = Object.fromEntries(
      Object.entries(this._draft!.nodes).map(([id, { links, config }]) => [
        id,
        // The rest stays in the file as somebody wrote it.
        config === old.nodes[id]?.config ? { links } : { links, settings: config },
      ]),
    );
    this._saving = true;
    this._leaving = false;
    this._saveError = undefined;
    try {
      // On a phone the nodes are shown in other places, that are not kept.
      const places = this.narrow ? layout : this._canvas.places;
      const change = { nodes, properties, ...(places && { layout: places }) };
      if (!flow_id) {
        const added = await this.hass.callWS<{ flow_id: string }>({ type: "flow/create", ...change });
        // Going back must not lead to an empty flow again.
        navigate(`${this.base}/${encodeURIComponent(added.flow_id)}`, true);
        return;
      }
      await this.hass.callWS({ type: "flow/save", flow_id, version: this._version, ...change });
      this._saved = true;
    } catch (err) {
      this._saving = false;
      const error = String((err as { message?: string })?.message ?? err);
      this._saveError = this._text("edit_failed", { error });
    }
  }

  /** The browser asks if the page may be closed. */
  private _unload = (event: BeforeUnloadEvent): void => {
    if (this._dirty && !this._saving) event.preventDefault();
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
    if (!this.flow.flow_id) return;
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
            this._change({ ...draft!, layout: { ...draft!.layout, [id]: [x, y] } }, `move ${id}`);
          }}
          @node-removed=${(event: CustomEvent<string>) =>
            this._change(removeNode(draft!, event.detail))}
          @connected=${(event: CustomEvent<Connection>) => this._link(event.detail, true)}
          @disconnected=${(event: CustomEvent<Connection>) => this._link(event.detail, false)}
        ></flow-canvas>
        <aside class=${draft ? "wide" : ""}>${draft ? this._editAside(draft) : this._viewAside()}</aside>
      </main>
    `;
  }

  /** Changed by somebody else, and saving would undo that. */
  private get _outdated(): boolean {
    return !this._saving && this.flow.nodes !== this._shown;
  }

  private _editHeader(draft: Flow) {
    return html`
      <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
        ?disabled=${this._saving} @click=${this._cancel}>
        ${icon(mdiClose)}
      </button>
      <h1>${this._text("edit_title", { name: draft.alias })}</h1>
      <button class="round" title=${this._text("undo")} aria-label=${this._text("undo")}
        ?disabled=${this._saving || !this._history.length} @click=${this._undo}>
        ${icon(mdiUndo)}
      </button>
      <button class="main" ?disabled=${this._saving || this._outdated} @click=${this._save}>
        ${this._text("save")}
      </button>
    `;
  }

  private _editAside(draft: Flow) {
    const busy = this._rebuilt && this._runs.some((run) => !run.finished);
    const error = this._outdated
      ? this._text("edit_changed")
      : this._saveError;
    return html`
      ${this._leaving
        ? html`
            <section class="card" role="alert">
              <p>${this._text("edit_leave")}</p>
              <div class="start">
                <button class="plain" @click=${this._leave}>${this._text("edit_discard")}</button>
                <button class="main" @click=${() => (this._leaving = false)}>
                  ${this._text("edit_continue")}
                </button>
              </div>
            </section>
          `
        : nothing}
      ${error ? html`<section class="card error" role="alert">${error}</section>` : nothing}
      ${busy ? html`<section class="card" role="status">${this._text("edit_busy")}</section>` : nothing}
      ${this._node ? keyed(this._node, this._settings(draft, this._node)) : nothing}
      ${this._node ? this._connections(draft, this._node) : this._properties(draft)}
      <section class="card add">
        <h2>${this._text("add_node")}</h2>
        <div class="kinds">${(["trigger", "condition", "action"] as Kind[]).map(
          (kind) => html`
            <flow-settings .hass=${this.hass} .kind=${kind} .narrow=${this.narrow}
              @configs=${(event: CustomEvent<Settings[]>) => this._add(event.detail)}></flow-settings>
          `,
        )}</div>
        <div class="start">
          <button class="plain" @click=${() => this._add([{ repeat: { count: 2 } }])}>
            ${icon(mdiRepeat)} ${this._text("add_repeat")}
          </button>
          <button class="plain" @click=${() => this._add([{ wait_for_all: null }])}>
            ${icon(mdiCallMerge)} ${this._text("merge")}
          </button>
        </div>
      </section>
      <section class="card">
        <p class="hint">${this._text(this.narrow ? "edit_help_phone" : "edit_help")}</p>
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
    this._change({ ...this._draft!, layout: null });
    // The drawing first has to choose the places, then they can be kept.
    await this.updateComplete;
    await this._canvas.updateComplete;
    if (this._draft) this._draft = { ...this._draft, layout: this._canvas.places };
  }

  private _settings(draft: Flow, id: string) {
    const { type, config } = draft.nodes[id]!;
    if (type === "repeat" || type === "wait_for_all") return this._own(id, config);
    const kind = type === "trigger" || type === "condition" ? type : "action";
    return html`
      <flow-settings .hass=${this.hass} .kind=${kind} .config=${config} .narrow=${this.narrow}
        @configs=${(event: CustomEvent<Settings[]>) => this._set(id, event.detail)}></flow-settings>
    `;
  }

  private _properties(draft: Flow) {
    return html`
      <section class="card properties">
        <h2>${this._text("properties")}</h2>
        <flow-properties .hass=${this.hass} .properties=${draft.properties}
          @properties=${({ detail }: CustomEvent<Settings>) => {
            const alias = String(detail["alias"] ?? draft.flow_id);
            this._change({ ...draft, alias, properties: detail }, "properties");
          }}></flow-properties>
        ${this._deleting
          ? html`
              <div role="alert">
                <p>${this._text("delete_sure", { name: this.flow.alias })}</p>
                <div class="start">
                  <button class="plain" @click=${() => (this._deleting = false)}>
                    ${this._text("cancel")}
                  </button>
                  <button class="plain remove" @click=${this._delete}>${this._text("delete_yes")}</button>
                </div>
              </div>
            `
          : draft.flow_id
            ? html`
                <button class="plain remove" ?disabled=${this._saving}
                  @click=${() => (this._deleting = true)}>
                  ${icon(mdiDelete)} ${this._text("delete_flow")}
                </button>
              `
            : nothing}
      </section>
    `;
  }

  private _own(id: string, config: Settings) {
    return html`
      <section class="card">
        <ha-selector
          .hass=${this.hass}
          .label=${this._text("name")}
          .selector=${{ text: {} }}
          .value=${config["alias"] ?? ""}
          .required=${false}
          @value-changed=${(event: CustomEvent<{ value?: string }>) => {
            event.stopPropagation();
            const { alias: _, ...rest } = config;
            const alias = event.detail.value;
            this._set(id, [alias ? { alias, ...rest } : rest]);
          }}
        ></ha-selector>
        ${"repeat" in config ? this._repeat(id, config) : nothing}
      </section>
    `;
  }

  /** Home Assistant has no editor for a loop without the steps inside. */
  private _repeat(id: string, config: Settings) {
    const repeat = (config["repeat"] ?? {}) as Settings;
    const simple = !("for_each" in repeat) && typeof repeat["count"] !== "string";
    return html`
        <ha-selector
          .hass=${this.hass}
          .label=${simple ? this._text("repeat_times") : ""}
          .selector=${simple ? { number: { min: 0, mode: "box" } } : { object: {} }}
          .value=${simple ? repeat["count"] : repeat}
          .required=${false}
          @value-changed=${(event: CustomEvent<{ value?: unknown }>) => {
            event.stopPropagation();
            const { value } = event.detail;
            const next = simple ? (value === undefined ? null : { count: value }) : value;
            this._set(id, [{ ...config, repeat: next }]);
          }}
        ></ha-selector>
    `;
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
        <button class="plain remove" @click=${() => this._change(removeNode(draft, id))}>
          ${icon(mdiDelete)} ${this._text("remove_node")}
        </button>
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
      ${this._saveError
        ? html`<section class="card error" role="alert">${this._saveError}</section>`
        : nothing}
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
      /* The settings of Home Assistant need more room. */
      aside.wide {
        width: 420px;
      }
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) flow-canvas {
        flex: 3;
        min-height: 0;
      }
      :host([narrow]) aside,
      :host([narrow]) aside.wide {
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
      /* A long form, that must not hide how to add a node. */
      :host([narrow]) .properties {
        order: 1;
      }
      .kinds {
        display: flex;
        flex-wrap: wrap;
        gap: 0 8px;
        margin: 8px 0;
      }
      .round:disabled {
        opacity: 0.4;
      }
      .plain.remove {
        color: var(--bad);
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
