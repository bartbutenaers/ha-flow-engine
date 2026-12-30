/** The page of one flow. It connects the drawing with what is next to it. */

import { mdiArrowLeft, mdiClose } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";

import "../actions/flow-actions.ts";
import "../canvas/flow-canvas.ts";
import type { FlowCanvas } from "../canvas/flow-canvas.ts";
import "../cards/flow-cards.ts";
import { EDIT_ACTIONS } from "../edit/actions/index.ts";
import { EDIT_CARDS } from "../edit/cards/index.ts";
import type { Places } from "../edit/changes/common.ts";
import { setLink } from "../edit/changes/link.ts";
import { moveNodes } from "../edit/changes/move.ts";
import type { EditContext } from "../edit/context.ts";
import type { Dialog } from "../edit/dialogs.ts";
import "../edit/flow-adder.ts";
import type { FlowAdder } from "../edit/flow-adder.ts";
import { addNodes, setNode } from "../edit/nodes.ts";
import { EditSession } from "../edit/session.ts";
import { errorText } from "../format.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Connection, Flow, Hass, Settings } from "../types.ts";
import "../ui/flow-resize.ts";
import { flowSwitch } from "../ui/flow-switch.ts";
import "../ui/flow-yaml.ts";
import { icon } from "../ui/icons.ts";
import { navigate } from "../ui/navigate.ts";
import { notify } from "../ui/notify.ts";
import { recall, remember } from "../ui/remember.ts";
import { buttonStyles, styles } from "../ui/styles.ts";
import { VIEW_ACTIONS } from "../view/actions/index.ts";
import { VIEW_CARDS } from "../view/cards/index.ts";
import type { ViewContext } from "../view/context.ts";
import { Runs } from "../view/runs.ts";
import { togetherPath } from "./paths.ts";

@customElement("flow-view")
export class FlowView extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property() base = "/flows";
  @property({ type: Boolean, reflect: true }) narrow = false;

  /** The ids of the chosen nodes. More than one only while editing. */
  @state() private _selected: string[] = [];
  /**
   * Goes up when the session or the runs below change. Lit does not look inside
   * objects, so this tells it to draw again.
   */
  @state() private _changes = 0;
  /** The flow as text, when somebody asked for it. */
  @state() private _shown?: { yaml: string; unsaved: boolean } | undefined;
  /** How wide somebody made the sidebar, in pixels. */
  @state() private _width = Number(recall("sidebar")[0]) || undefined;
  private _session = new EditSession(() => this._changes++);
  private _runs = new Runs(() => this._changes++);
  @query("flow-canvas") private _canvas!: FlowCanvas;
  @query("flow-adder") private _adder!: FlowAdder;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  /**
   * Home Assistant gives a new `hass` many times a second, for every change in the
   * house. Only draw again when an entity of this flow changed.
   */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    // While editing, always draw again: the settings of a node can show any entity.
    if (this._session.draft || changed.size > 1 || !changed.has("hass")) {
      return true;
    }
    const old = changed.get("hass");
    const ids = [
      this.flow.entity_id,
      ...Object.values(this.flow.nodes).flatMap(
        (node) => node.config["entity_id"] ?? []
      ),
    ] as string[];
    return (
      !old ||
      old.localize !== this.hass.localize ||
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
        this._selected = [];
        session.close();
        if (!this.flow.flow_id) {
          session.create(
            this.flow,
            this._text("new_flow"),
            this.narrow ? null : {}
          );
        }
      }
      // The panel got the flow again. If we saved it, this is the saved one, so editing
      // can stop.
      session.close(true);
      void this._runs.load(this.hass);
    }
    const { nodes } = session.draft ?? this.flow;
    const left = this._selected.filter((id) => nodes[id]);
    this._selected = session.draft ? left : left.slice(0, 1);
  }

  /**
   * When somebody closes or reloads the page with unsaved changes, let the browser ask
   * if that is all right.
   */
  private _unload = (event: BeforeUnloadEvent): void => {
    if (this._session.dirty && !this._session.saving) event.preventDefault();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("beforeunload", this._unload);
    // Home Assistant takes the panel away when somebody goes to another page, and can
    // put the same one back later.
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
    // Keep all nodes where they are now. If the panel would choose the places again
    // after every change, nodes would jump around while somebody edits.
    const layout = this.narrow ? this.flow.layout : this._canvas.places;
    void this._session.open(this.hass, this.flow, layout, () => this.flow);
  }

  private _cancel(): void {
    // One wrong click must not lose the work.
    if (this._session.dirty && !this._session.leaving) {
      this._session.set({ leaving: true });
    } else this._leave();
  }

  private _leave(): void {
    if (this.flow.flow_id) this._session.close();
    else navigate(this.base);
  }

  /**
   * The places to save. A phone shows the nodes in other places. Those must not replace the
   * ones that somebody chose on a wide screen.
   */
  private get _places(): Flow["layout"] {
    return this.narrow ? this._session.draft!.layout : this._canvas.places;
  }

  /** Show the flow as text. */
  private async _yaml(): Promise<void> {
    const session = this._session;
    const unsaved = session.dirty;
    try {
      const places = session.draft ? this._places : null;
      const yaml = await session.yaml(this.hass, this.flow, places);
      this._shown = { yaml, unsaved };
    } catch (err) {
      session.set({ error: errorText(err, this.hass) });
    }
  }

  private _hideYaml(): void {
    this._shown = undefined;
  }

  private async _save(): Promise<void> {
    const added = await this._session.save(this.hass, this._places);
    // The new flow has an address now. Put it in place of the one of the empty flow, or
    // the back button opens that again.
    if (added) navigate(`${this.base}/${encodeURIComponent(added)}`, true);
  }

  private async _delete(): Promise<void> {
    if (await this._session.remove(this.hass)) navigate(this.base, true);
  }

  /** Let the panel choose the places again. */
  private async _arrange(): Promise<void> {
    this._session.change({ ...this._session.draft!, layout: null });
    // Wait until the drawing has chosen the places, and then keep them.
    await this.updateComplete;
    await this._canvas.updateComplete;
    this._session.place(this._canvas.places);
  }

  /** Choose nodes, such as new ones, and make sure that people see them. */
  private async _select(ids: string[]): Promise<void> {
    this._selected = ids;
    await this.updateComplete;
    await this._canvas.updateComplete;
    const last = this._selected.at(-1);
    if (last) this._canvas.show(last);
  }

  private async _addWith(type: Dialog): Promise<void> {
    if (await this._adder.open(type)) return;
    this._session.set({ error: this._text("edit_no_settings") });
  }

  /** Somebody chose something in the dialog of Home Assistant. */
  private _added(event: CustomEvent<Settings[]>): void {
    addNodes(this._editContext(this._session.draft!), event.detail);
  }

  private _link(link: Connection, add: boolean): void {
    this._session.change(setLink(this._session.draft!, link, add));
  }

  /** Somebody made the sidebar wider or narrower, or wants the usual width again. */
  private _resized({ detail }: CustomEvent<number | undefined>): void {
    this._width = detail;
    remember("sidebar", detail ? [String(detail)] : []);
  }

  private _editContext(draft: Flow): EditContext {
    return {
      hass: this.hass,
      session: this._session,
      draft,
      flow: this.flow,
      running: this._runs.running,
      narrow: this.narrow,
      selected: this._selected,
      select: (ids) => void this._select(ids),
      addWith: (type) => void this._addWith(type),
      arrange: () => void this._arrange(),
      yaml: () => void this._yaml(),
      leave: () => this._leave(),
      remove: () => void this._delete(),
      notify: (message) => notify(this, message),
      text: (key, values) => this._text(key, values),
    };
  }

  private get _viewContext(): ViewContext {
    return {
      hass: this.hass,
      flow: this.flow,
      runs: this._runs,
      node: this._selected[0],
      error: this._session.error,
      yaml: () => void this._yaml(),
      edit: () => this._edit(),
      together: () => navigate(togetherPath(this.base, [this.flow.flow_id])),
    };
  }

  private _nodeSelected(event: CustomEvent<string[]>): void {
    this._selected = event.detail;
  }

  /** Somebody changed one value on the node itself. */
  private _nodeChanged({
    detail,
  }: CustomEvent<{ id: string; config: Settings }>): void {
    const context = this._editContext(this._session.draft!);
    setNode(context, detail.id, [detail.config]);
  }

  private _nodesMoved({ detail }: CustomEvent<Places>): void {
    const { draft } = this._session;
    this._session.change(
      moveNodes(draft!, detail),
      `move ${Object.keys(detail)}`
    );
  }

  private _connected(event: CustomEvent<Connection>): void {
    this._link(event.detail, true);
  }

  private _disconnected(event: CustomEvent<Connection>): void {
    this._link(event.detail, false);
  }

  private _back(): void {
    navigate(this.base);
  }

  protected override render() {
    const { draft } = this._session;
    const context = draft && this._editContext(draft);
    return html`
      <header>${draft ? this._editHeader(draft) : this._viewHeader()}</header>
      <main>
        <div class="drawing">
          <flow-canvas
            .editing=${Boolean(draft)}
            .hass=${this.hass}
            .flow=${draft ?? this.flow}
            .run=${draft ? undefined : this._runs.chosen}
            .selected=${this._selected}
            .narrow=${this.narrow}
            @node-selected=${this._nodeSelected}
            @nodes-moved=${this._nodesMoved}
            @node-changed=${this._nodeChanged}
            @connected=${this._connected}
            @disconnected=${this._disconnected}
          ></flow-canvas>
          ${
            context
              ? html`
                  <div class="toolbar card">
                    <flow-actions
                      .language=${this.hass.language}
                      .groups=${EDIT_ACTIONS}
                      .context=${context}
                      .disabled=${this._session.saving}
                    ></flow-actions>
                  </div>
                `
              : nothing
          }
        </div>
        <aside
          class=${draft ? "wide" : ""}
          style=${ifDefined(draft && this._width ? `--sidebar: ${this._width}px` : undefined)}
        >
          ${
            context
              ? html`
                  ${
                    this.narrow
                      ? nothing
                      : html`<flow-resize
                          title=${this._text("resize")}
                          @resized=${this._resized}
                        ></flow-resize>`
                  }
                  <flow-cards
                    .cards=${EDIT_CARDS}
                    .context=${context}
                  ></flow-cards>
                  <flow-adder
                    .hass=${this.hass}
                    .narrow=${this.narrow}
                    @configs=${this._added}
                  ></flow-adder>
                `
              : html`<flow-cards
                  .cards=${VIEW_CARDS}
                  .context=${this._viewContext}
                ></flow-cards>`
          }
        </aside>
      </main>
      ${
        this._shown
          ? html`
              <flow-yaml
                .hass=${this.hass}
                .yaml=${this._shown.yaml}
                .unsaved=${this._shown.unsaved}
                @closed=${this._hideYaml}
              ></flow-yaml>
            `
          : nothing
      }
    `;
  }

  private _editHeader(draft: Flow) {
    const { saving } = this._session;
    return html`
      <button
        class="round"
        title=${this._text("cancel")}
        aria-label=${this._text("cancel")}
        ?disabled=${saving}
        @click=${this._cancel}
      >
        ${icon(mdiClose)}
      </button>
      <h1>${this._text("edit_title", { name: draft.alias })}</h1>
      <button
        class="main"
        ?disabled=${saving || this._session.outdated(this.flow)}
        @click=${this._save}
      >
        ${this._text("save")}
      </button>
    `;
  }

  private _viewHeader() {
    const flow = this.flow;
    return html`
      <button
        class="round"
        title=${this._text("back")}
        aria-label=${this._text("back")}
        @click=${this._back}
      >
        ${icon(mdiArrowLeft)}
      </button>
      <h1>${flow.alias}</h1>
      <flow-actions
        .language=${this.hass.language}
        .groups=${VIEW_ACTIONS}
        .context=${this._viewContext}
      ></flow-actions>
      ${flowSwitch(this.hass, flow)}
    `;
  }

  static override styles = [
    styles,
    buttonStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        height: calc(
          100dvh - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            )
        );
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
      .drawing {
        position: relative;
        display: flex;
        flex: 1;
        min-width: 0;
      }
      flow-canvas {
        flex: 1;
        min-width: 0;
      }
      /* On top of the drawing. */
      .toolbar {
        position: absolute;
        top: 12px;
        left: 50%;
        width: max-content;
        max-width: calc(100% - 24px);
        padding: 4px;
        transform: translateX(-50%);
        --action-size: 36px;
      }
      .toolbar flow-actions {
        flex-wrap: wrap;
        justify-content: center;
      }
      /* No room to lose here, so it is above the drawing, and scrolls. */
      :host([narrow]) .drawing {
        flex-direction: column;
      }
      :host([narrow]) .toolbar {
        position: static;
        order: -1;
        flex: none;
        width: auto;
        max-width: none;
        padding: 0 4px;
        overflow-x: auto;
        border-width: 0 0 1px;
        border-radius: 0;
        transform: none;
        scrollbar-width: none;
        --action-size: 44px;
      }
      :host([narrow]) .toolbar flow-actions {
        flex-wrap: nowrap;
        justify-content: start;
        width: max-content;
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
      /* As the sidebar of the automation editor: as wide, and loose from the edges. When
         nobody chose a width, the toolbar has to fit next to it on one line. */
      aside.wide {
        position: relative;
        flex: none;
        width: clamp(375px, var(--sidebar, calc(100% - 780px)), 500px);
        padding: 16px 12px 9px 0;
        overflow: visible;
        border: none;
      }
      aside.wide[style] {
        width: clamp(375px, var(--sidebar), calc(100% - 350px));
      }
      :host([narrow]) main {
        flex-direction: column;
      }
      :host([narrow]) .drawing {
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
      :host([narrow]) aside.wide {
        gap: 0;
        padding: 0;
        overflow: hidden;
      }
      header .main {
        flex: none;
        padding: 0 20px;
      }
    `,
  ];
}
