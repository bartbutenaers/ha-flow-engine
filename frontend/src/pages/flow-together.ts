/**
 * Several flows on one drawing, to see how they work together.
 *
 * The person decides which ones, and can change that at any moment. It is only a way to
 * look: nothing is saved, and the flows do not notice it.
 */

import { mdiArrowLeft, mdiPlus } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "../canvas/flow-canvas.ts";
import type { Draw } from "../canvas/flow-canvas.ts";
import { NODE } from "../canvas/viewport.ts";
import { apart, drawTogether, mergeFlows } from "../layout/together.ts";
import type { Frame } from "../layout/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Flow, Hass } from "../types.ts";
import { icon } from "../ui/icons.ts";
import { navigate } from "../ui/navigate.ts";
import { Roomy } from "../ui/roomy.ts";
import { asideStyles, styles } from "../ui/styles.ts";
import "../view/flow-details.ts";
import { frameHead } from "./frame-head.ts";
import { idsIn, togetherPath } from "./paths.ts";

@customElement("flow-together")
export class FlowTogether extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property() base = "/flows";
  @property({ type: Boolean, reflect: true }) narrow = false;
  /** All flows that there are, to choose from. */
  @property({ attribute: false }) flows: Flow[] = [];
  /** The address, which says what is shown. */
  @property() path = "";

  @state() private _search = "";
  /** The id of the chosen node, with its flow. */
  @state() private _node?: string | undefined;

  private _roomy = new Roomy(this);
  private _shown: Flow[] = [];
  private _merged = mergeFlows([]);
  private _draw: Draw = (_flow, narrow) =>
    drawTogether(this._shown, NODE, narrow);

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  /**
   * Home Assistant gives a new `hass` many times a second, for every change in the
   * house. Only draw again when a flow was switched on or off.
   */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    const old = changed.get("hass");
    return (
      changed.size > 1 ||
      !old ||
      old.localize !== this.hass.localize ||
      old.language !== this.hass.language ||
      this._shown.some(
        ({ entity_id: id }) => old.states[id] !== this.hass.states[id]
      )
    );
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("flows") && !changed.has("path")) return;
    const before = this._shown;
    this._shown = (idsIn(this.path) ?? []).flatMap(
      (id) => this.flows.find((flow) => flow.flow_id === id) ?? []
    );
    // The list is loaded again after every run. Only draw again when that is needed, or
    // the zoom that somebody chose is lost.
    const same =
      before.length === this._shown.length &&
      this._shown.every(
        ({ flow_id, nodes, layout }, index) =>
          flow_id === before[index]!.flow_id &&
          nodes === before[index]!.nodes &&
          JSON.stringify(layout) === JSON.stringify(before[index]!.layout)
      );
    if (!same) this._merged = mergeFlows(this._shown);
    if (this._node && !this._merged.nodes[this._node]) this._node = undefined;
  }

  private _show(ids: string[]): void {
    navigate(togetherPath(this.base, ids));
  }

  private get _ids(): string[] {
    return this._shown.map((flow) => flow.flow_id);
  }

  private _back(): void {
    navigate(this.base);
  }

  private _head = ({ id }: Frame) => {
    const flow = this._shown.find((one) => one.flow_id === id);
    if (!flow) return nothing;
    const open = () => navigate(`${this.base}/${encodeURIComponent(id)}`);
    const remove = () => this._show(this._ids.filter((other) => other !== id));
    return frameHead(this.hass, flow, open, remove);
  };

  private _nodeSelected(event: CustomEvent<string[]>): void {
    this._node = event.detail[0];
  }

  private _searched(event: Event): void {
    this._search = (event.target as HTMLInputElement).value;
  }

  protected override render() {
    return html`
      <header>
        <button
          class="round"
          title=${this._text("back")}
          aria-label=${this._text("back")}
          @click=${this._back}
        >
          ${icon(mdiArrowLeft)}
        </button>
        <h1>${this._text("together")}</h1>
      </header>
      <main>
        <flow-canvas
          .hass=${this.hass}
          .flow=${this._merged}
          .draw=${this._draw}
          .head=${this._head}
          .selected=${this._node ? [this._node] : []}
          .narrow=${this.narrow}
          .beside=${this._roomy.yes && Boolean(this._node)}
          @node-selected=${this._nodeSelected}
          >${this._roomy.yes ? this._details() : nothing}</flow-canvas
        >
        <aside>
          ${this._roomy.yes ? nothing : this._details()} ${this._picker()}
        </aside>
      </main>
    `;
  }

  private _details() {
    if (!this._node) return nothing;
    const { flow: flowId, node: id } = apart(this._node);
    const flow = this._shown.find((one) => one.flow_id === flowId);
    return html`
      <flow-details
        .hass=${this.hass}
        .nodeId=${id}
        .node=${flow!.nodes[id]}
      ></flow-details>
    `;
  }

  /** The flows that are not on the drawing yet, to add one. */
  private _picker() {
    const wanted = this._search.trim().toLowerCase();
    const others = this.flows.filter((flow) => !this._shown.includes(flow));
    const found = others.filter(({ alias }) =>
      alias.toLowerCase().includes(wanted)
    );
    return html`
      <section class="card">
        <h2>${this._text("together_add")}</h2>
        ${
          others.length
            ? html`
                <input
                  type="search"
                  .value=${this._search}
                  placeholder=${this._text("together_search")}
                  aria-label=${this._text("together_search")}
                  @input=${this._searched}
                />
              `
            : html`<p class="hint">${this._text("together_all")}</p>`
        }
        ${found.map((flow) => this._option(flow))}
        ${
          others.length && !found.length
            ? html`<p class="hint">${this._text("together_nothing")}</p>`
            : nothing
        }
      </section>
    `;
  }

  private _option({ flow_id, alias }: Flow) {
    const add = () => this._show([...this._ids, flow_id]);
    return html`
      <button class="option" @click=${add}>
        ${icon(mdiPlus)} <span>${alias}</span>
      </button>
    `;
  }

  static override styles = [
    styles,
    asideStyles,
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
        flex: none;
        align-items: center;
        gap: 8px;
        min-height: var(--header-height, 56px);
        padding: 0 16px 0 4px;
        background: var(--app-header-background-color, var(--card));
        color: var(--app-header-text-color, inherit);
        border-bottom: 1px solid var(--line);
      }
      h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 400;
      }
      main {
        display: flex;
        flex: 1;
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
        border-top: 1px solid var(--line);
        border-left: none;
      }
      input {
        width: 100%;
        min-height: 44px;
        margin: 4px 0 8px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--card);
        color: inherit;
        font: inherit;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 4px 8px;
        border: none;
        border-radius: 8px;
        background: none;
        text-align: left;
        overflow-wrap: anywhere;
      }
      .option:hover {
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
      }
      .option .icon {
        color: var(--busy);
      }
    `,
  ];
}
