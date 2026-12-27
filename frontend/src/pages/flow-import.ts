/** Choose an automation, see it as a flow, and add it. */

import { mdiArrowLeft } from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import "../canvas/flow-canvas.ts";
import { errorText } from "../format.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Automation, Flow, FlowNodes, Hass } from "../types.ts";
import { debug } from "../ui/debug.ts";
import { icon } from "../ui/icons.ts";
import { navigate } from "../ui/navigate.ts";
import { styles } from "../ui/styles.ts";

@customElement("flow-import")
export class FlowImport extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property() base = "/flows";
  @property({ type: Boolean, reflect: true }) narrow = false;

  @state() private _automations?: Automation[];
  @state() private _search = "";
  @state() private _chosen?: Automation;
  @state() private _preview?: { flow: Flow; yaml: string };
  @state() private _error?: string;
  @state() private _busy = false;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  /**
   * Home Assistant gives a new `hass` many times a second, for every change in the
   * house. Nothing on this page depends on that.
   */
  protected override shouldUpdate(changed: Map<PropertyKey, unknown>): boolean {
    const quiet = changed.size === 1 && changed.has("hass") && this.hasUpdated;
    if (!quiet) return true;
    // Only the texts of errors matter. They are loaded separately, and can come after
    // the page.
    return (changed.get("hass") as Hass).localize !== this.hass.localize;
  }

  protected override async firstUpdated(): Promise<void> {
    try {
      this._automations = await this.hass.callWS<Automation[]>({
        type: "flow/automations",
      });
    } catch (err) {
      debug("no automations", err);
      this._error = errorText(err, this.hass);
    }
  }

  private async _choose(automation: Automation): Promise<void> {
    this._chosen = automation;
    this._preview = undefined;
    this._error = undefined;
    try {
      const result = await this.hass.callWS<{ nodes: FlowNodes; yaml: string }>(
        {
          type: "flow/convert",
          entity_id: automation.entity_id,
        }
      );
      // The answer took a while, and somebody chose another automation meanwhile.
      if (this._chosen !== automation) return;
      // This automation is not a flow yet, but the drawing can only show a flow. So
      // make one that is only used here.
      const flow: Flow = {
        flow_id: automation.entity_id,
        entity_id: "",
        alias: automation.name,
        description: null,
        mode: "",
        nodes: result.nodes,
        layout: null,
        last_run: null,
      };
      this._preview = { flow, yaml: result.yaml };
    } catch (err) {
      debug("cannot convert", err);
      if (this._chosen === automation) this._error = errorText(err, this.hass);
    }
  }

  private async _add(): Promise<void> {
    this._busy = true;
    this._error = undefined;
    try {
      const { flow_id } = await this.hass.callWS<{ flow_id: string }>({
        type: "flow/import",
        entity_id: this._chosen!.entity_id,
      });
      navigate(`${this.base}/${encodeURIComponent(flow_id)}`);
    } catch (err) {
      debug("cannot add the flow", err);
      this._error = errorText(err, this.hass);
    } finally {
      this._busy = false;
    }
  }

  private _back(): void {
    if (this._chosen) {
      this._chosen = undefined;
      this._preview = undefined;
      this._error = undefined;
    } else {
      navigate(this.base);
    }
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
        <h1>${this._chosen?.name ?? this._text("convert")}</h1>
      </header>
      ${this._chosen ? this._renderChosen() : this._renderList()}
    `;
  }

  private _renderList() {
    const all = this._automations;
    const wanted = this._search.trim().toLowerCase();
    const found = all?.filter((item) =>
      item.name.toLowerCase().includes(wanted)
    );
    return html`
      <main class="list">
        ${
          this._error
            ? html`<p class="error" role="alert">
                ${this._text("convert_failed", { error: this._error })}
              </p>`
            : nothing
        }
        ${
          !all
            ? html`<p>${this._error ? nothing : this._text("loading")}</p>`
            : !all.length
              ? html`<p>${this._text("convert_none")}</p>`
              : html`
                  <p>${this._text("convert_help")}</p>
                  <input
                    type="search"
                    .value=${this._search}
                    placeholder=${this._text("convert_search")}
                    aria-label=${this._text("convert_search")}
                    @input=${this._searched}
                  />
                  ${
                    found!.length
                      ? html`<div class="card">
                          ${found!.map((item) => this._row(item))}
                        </div>`
                      : html`<p>${this._text("convert_nothing")}</p>`
                  }
                `
        }
      </main>
    `;
  }

  private _searched(event: Event): void {
    this._search = (event.target as HTMLInputElement).value;
  }

  private _row(item: Automation) {
    const choose = () => this._choose(item);
    return html`
      <button class="row" ?disabled=${Boolean(item.problem)} @click=${choose}>
        <span>${item.name}</span>
        ${
          item.problem
            ? html`<small
                >${this._text("convert_cannot", { error: errorText(item.problem, this.hass) })}</small
              >`
            : nothing
        }
      </button>
    `;
  }

  private _renderChosen() {
    const preview = this._preview;
    return html`
      ${
        preview
          ? html`
              <flow-canvas
                .hass=${this.hass}
                .flow=${preview.flow}
                .narrow=${this.narrow}
              ></flow-canvas>
            `
          : html`<div class="space">
              ${this._error ? nothing : this._text("loading")}
            </div>`
      }
      <footer>
        ${
          this._error
            ? html`<p class="error" role="alert">
                ${this._text("convert_failed", { error: this._error })}
              </p>`
            : nothing
        }
        <p>${this._text("convert_warning")}</p>
        <button
          class="main"
          ?disabled=${!preview || this._busy}
          @click=${this._add}
        >
          ${this._text("convert_add")}
        </button>
        ${
          preview
            ? html`
                <details>
                  <summary>YAML</summary>
                  <pre>${preview.yaml}</pre>
                </details>
              `
            : nothing
        }
      </footer>
    `;
  }

  static override styles = [
    styles,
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
        background: var(--primary-background-color, #fafafa);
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
        flex: 1;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 20px;
        font-weight: 400;
      }
      .list {
        flex: 1;
        width: 100%;
        max-width: 760px;
        margin: 0 auto;
        padding: 8px 16px 16px;
        overflow-y: auto;
      }
      input {
        width: 100%;
        min-height: 44px;
        margin: 4px 0 12px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--card);
        color: inherit;
        font: inherit;
        font-size: 16px;
      }
      .card {
        overflow: hidden;
      }
      .row {
        display: block;
        width: 100%;
        min-height: 52px;
        padding: 10px 16px;
        border: none;
        background: none;
        font-size: 16px;
        text-align: left;
        overflow-wrap: anywhere;
      }
      .row + .row {
        border-top: 1px solid var(--line);
      }
      .row:hover:enabled {
        background: color-mix(in srgb, var(--quiet) 8%, transparent);
      }
      .row:disabled {
        cursor: default;
        color: var(--quiet);
      }
      small {
        display: block;
        font-size: 13px;
      }
      flow-canvas,
      .space {
        flex: 1;
        min-height: 0;
      }
      .space {
        display: grid;
        place-items: center;
      }
      footer {
        flex: none;
        max-height: 50%;
        padding: 12px 16px;
        overflow-y: auto;
        border-top: 1px solid var(--line);
        background: var(--card);
      }
      p {
        margin: 4px 0 12px;
      }
      .error {
        color: var(--bad);
        overflow-wrap: anywhere;
      }
      .main {
        min-height: 44px;
        padding: 0 24px;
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
      summary {
        display: flex;
        align-items: center;
        min-height: 44px;
        color: var(--busy);
        cursor: pointer;
      }
      pre {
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
