/** The page of one flow. It connects the drawing with what is next to it. */

import { mdiArrowLeft, mdiClose, mdiPencil, mdiUndo } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

import "../canvas/flow-canvas.ts";
import type { FlowCanvas } from "../canvas/flow-canvas.ts";
import { removeNode, setLink } from "../edit/draft.ts";
import "../edit/flow-editor.ts";
import { EditSession } from "../edit/session.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Connection, Flow, Hass, Run } from "../types.ts";
import { icon } from "../ui/icons.ts";
import { navigate } from "../ui/navigate.ts";
import { buttonStyles, styles } from "../ui/styles.ts";
import "../view/flow-details.ts";
import "../view/flow-runs.ts";
import { Runs } from "../view/runs.ts";

@customElement("flow-view")
export class FlowView extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property() base = "/flows";
  @property({ type: Boolean, reflect: true }) narrow = false;

  /** The chosen node. */
  @state() private _node?: string;
  /** Goes up when something changes in the two below, because Lit does not look inside. */
  @state() private _changes = 0;
  private _session = new EditSession(() => this._changes++);
  private _runs = new Runs(() => this._changes++);
  @query("flow-canvas") private _canvas!: FlowCanvas;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  /** `hass` changes many times a second, most of that is not about this flow. */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    // The settings of a node can show any entity.
    if (this._session.draft || changed.size > 1 || !changed.has("hass")) return true;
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
    const session = this._session;
    if (changed.has("flow")) {
      if (changed.get("flow")?.flow_id !== this.flow.flow_id) {
        this._runs.show(this.flow.flow_id);
        this._node = undefined;
        session.close();
        if (!this.flow.flow_id) {
          session.create(this.flow, this._text("new_flow"), this.narrow ? null : {});
        }
      }
      // This is what was saved.
      session.close(true);
      void this._runs.load(this.hass);
    }
    if (this._node && !(session.draft ?? this.flow).nodes[this._node]) this._node = undefined;
  }

  /** The browser asks if the page may be closed. */
  private _unload = (event: BeforeUnloadEvent): void => {
    if (this._session.dirty && !this._session.saving) event.preventDefault();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("beforeunload", this._unload);
    // Home Assistant can take the panel away and put it back.
    if (this.hasUpdated) this._runs.start(this.hass);
  }

  protected override firstUpdated(): void {
    this._runs.start(this.hass);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._runs.stop();
    window.removeEventListener("beforeunload", this._unload);
  }

  private _edit(): void {
    // Fixed places, or everything would move with each connection.
    const layout = this.narrow ? this.flow.layout : this._canvas.places;
    void this._session.open(this.hass, this.flow, layout, () => this.flow);
  }

  private _cancel(): void {
    // One wrong click must not lose the work.
    if (this._session.dirty && !this._session.leaving) this._session.set({ leaving: true });
    else this._leave();
  }

  private _leave(): void {
    if (this.flow.flow_id) this._session.close();
    else navigate(this.base);
  }

  private async _save(): Promise<void> {
    // On a phone the nodes are shown in other places, that are not kept.
    const places = this.narrow ? this._session.draft!.layout : this._canvas.places;
    const added = await this._session.save(this.hass, places);
    // Going back must not lead to an empty flow again.
    if (added) navigate(`${this.base}/${encodeURIComponent(added)}`, true);
  }

  private async _delete(): Promise<void> {
    if (await this._session.remove(this.hass)) navigate(this.base, true);
  }

  /** Let the panel choose the places again. */
  private async _arrange(): Promise<void> {
    this._session.change({ ...this._session.draft!, layout: null });
    // The drawing first has to choose the places, then they can be kept.
    await this.updateComplete;
    await this._canvas.updateComplete;
    this._session.place(this._canvas.places);
  }

  /** Choose a node that was just added, and make sure that people see it. */
  private async _choose(id: string): Promise<void> {
    this._node = id;
    await this.updateComplete;
    await this._canvas.updateComplete;
    if (this._node) this._canvas.show(this._node);
  }

  private _link(link: Connection, add: boolean): void {
    this._session.change(setLink(this._session.draft!, link, add));
  }

  private _toggle(event: Event): void {
    const on = (event.target as HTMLInputElement).checked;
    void this.hass.callService("flow", on ? "turn_on" : "turn_off", {}, {
      entity_id: this.flow.entity_id,
    });
  }

  protected override render() {
    const session = this._session;
    const { draft } = session;
    return html`
      <header>${draft ? this._editHeader(draft) : this._viewHeader()}</header>
      <main>
        <flow-canvas
          .editing=${Boolean(draft)}
          .hass=${this.hass}
          .flow=${draft ?? this.flow}
          .run=${draft ? undefined : this._runs.chosen}
          .selected=${this._node}
          .narrow=${this.narrow}
          @node-selected=${(event: CustomEvent<string | undefined>) => {
            this._node = event.detail;
          }}
          @node-moved=${({ detail: { id, x, y } }: CustomEvent) => {
            session.change({ ...draft!, layout: { ...draft!.layout, [id]: [x, y] } }, `move ${id}`);
          }}
          @node-removed=${(event: CustomEvent<string>) =>
            session.change(removeNode(draft!, event.detail))}
          @connected=${(event: CustomEvent<Connection>) => this._link(event.detail, true)}
          @disconnected=${(event: CustomEvent<Connection>) => this._link(event.detail, false)}
        ></flow-canvas>
        <aside class=${draft ? "wide" : ""}>${draft ? this._editAside() : this._viewAside()}</aside>
      </main>
    `;
  }

  private _editHeader(draft: Flow) {
    const { saving, canUndo } = this._session;
    return html`
      <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
        ?disabled=${saving} @click=${this._cancel}>
        ${icon(mdiClose)}
      </button>
      <h1>${this._text("edit_title", { name: draft.alias })}</h1>
      <button class="round" title=${this._text("undo")} aria-label=${this._text("undo")}
        ?disabled=${saving || !canUndo} @click=${() => this._session.undo()}>
        ${icon(mdiUndo)}
      </button>
      <button class="main" ?disabled=${saving || this._session.outdated(this.flow)} @click=${this._save}>
        ${this._text("save")}
      </button>
    `;
  }

  private _editAside() {
    return html`
      <flow-editor
        .hass=${this.hass}
        .session=${this._session}
        .flow=${this.flow}
        .node=${this._node}
        .running=${this._runs.running}
        .narrow=${this.narrow}
        @node-added=${(event: CustomEvent<string>) => this._choose(event.detail)}
        @arrange=${this._arrange}
        @leave=${this._leave}
        @delete=${this._delete}
      ></flow-editor>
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
    const { error } = this._session;
    const id = this._node;
    return html`
      ${error ? html`<section class="card error" role="alert">${error}</section>` : nothing}
      ${id
        ? html`
            <flow-details .hass=${this.hass} .id=${id} .node=${this.flow.nodes[id]}
              .run=${this._runs.chosen}></flow-details>
          `
        : nothing}
      <flow-runs
        .hass=${this.hass}
        .flow=${this.flow}
        .runs=${this._runs.all}
        .chosen=${this._runs.chosen}
        .picked=${Boolean(id)}
        @run-chosen=${(event: CustomEvent<Run>) => this._runs.choose(event.detail)}
        @started=${() => this._runs.chooseLatest()}
      ></flow-runs>
    `;
  }

  static override styles = [
    styles,
    buttonStyles,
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
      header .main {
        flex: none;
        padding: 0 20px;
      }
      section.error {
        flex: none;
        padding: 12px 16px;
        color: var(--bad);
        overflow-wrap: anywhere;
      }
    `,
  ];
}
