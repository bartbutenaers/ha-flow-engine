/**
 * Everything next to the drawing while a flow is being edited.
 *
 * It changes the draft in the session. Only which node is chosen is up to the page,
 * because the drawing needs that too: `node-added` tells to choose another one.
 */

import { mdiClose, mdiDelete, mdiGraphOutline } from "@mdi/js";
import { html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";

import { nodeTitle } from "../explain.ts";
import { kindFor, kindOf, KINDS, portsOf, portText } from "../nodes/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Connection, Flow, Hass, Settings } from "../types.ts";
import { icon } from "../ui/icons.ts";
import { asideStyles, buttonStyles, styles } from "../ui/styles.ts";
import { addNode, changeNode, removeNode, setLink } from "./draft.ts";
import "./flow-fields.ts";
import "./flow-properties.ts";
import "./flow-settings.ts";
import { DIALOGS } from "./flow-settings.ts";
import type { EditSession } from "./session.ts";

@customElement("flow-editor")
export class FlowEditor extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  /** The same object every time, with other things in it. */
  @property({ attribute: false, hasChanged: () => true }) session!: EditSession;
  /** The flow as it is now, to notice changes by somebody else. */
  @property({ attribute: false }) flow!: Flow;
  @property() node?: string;
  /** The flow is running at this moment. */
  @property({ type: Boolean }) running = false;
  @property({ type: Boolean, reflect: true }) narrow = false;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  private _tell(name: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }

  private _add(configs: Settings[], behind = this.node): void {
    for (const config of configs) {
      const name = kindFor(config).refuses?.(config);
      this.session.set({ error: name && this._text("edit_tree", { name }) });
      if (name) return;
      const { flow, id } = addNode(this.session.draft!, config, behind);
      this.session.change(flow);
      behind = id;
      this._tell("node-added", id);
    }
  }

  /** The editor of Home Assistant can also copy a node, or remove it. */
  private _set(id: string, [config, ...copies]: Settings[]): void {
    const { session } = this;
    if (!config) {
      session.change(removeNode(session.draft!, id));
      return;
    }
    session.change(changeNode(session.draft!, id, config), `settings ${id}`);
    if (copies.length) this._add(copies, id);
  }

  protected override render() {
    const { session, node } = this;
    const { draft } = session;
    if (!draft) return nothing;
    // Just removed, the page will notice in a moment.
    const id = node && draft.nodes[node] ? node : undefined;
    const error = session.outdated(this.flow) ? this._text("edit_changed") : session.error;
    return html`
      ${session.leaving ? this._leaving() : nothing}
      ${error ? html`<section class="card error" role="alert">${error}</section>` : nothing}
      ${session.rebuilt && this.running
        ? html`<section class="card" role="status">${this._text("edit_busy")}</section>`
        : nothing}
      ${id ? keyed(id, this._settings(draft, id)) : nothing}
      ${id ? this._connections(draft, id) : this._properties(draft)}
      ${this._adding()} ${this._help()}
    `;
  }

  private _leaving() {
    return html`
      <section class="card" role="alert">
        <p>${this._text("edit_leave")}</p>
        <div class="start">
          <button class="plain" @click=${() => this._tell("leave")}>${this._text("edit_discard")}</button>
          <button class="main" @click=${() => this.session.set({ leaving: false })}>
            ${this._text("edit_continue")}
          </button>
        </div>
      </section>
    `;
  }

  private _settings(draft: Flow, id: string) {
    const { config } = draft.nodes[id]!;
    const { editor } = kindOf(draft.nodes[id]!);
    const change = (event: CustomEvent<Settings[]>) => this._set(id, event.detail);
    if (typeof editor === "function") {
      return html`
        <section class="card">
          <flow-fields .hass=${this.hass} .config=${config} .fields=${editor(config)}
            @configs=${change}></flow-fields>
        </section>
      `;
    }
    return html`
      <flow-settings .hass=${this.hass} .kind=${editor} .config=${config} .narrow=${this.narrow}
        @configs=${change}></flow-settings>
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
          ? all.map((link) => this._connection(draft, link))
          : html`<p class="hint">${this._text("connections_none")}</p>`}
        <button class="plain remove" @click=${() => this.session.change(removeNode(draft, id))}>
          ${icon(mdiDelete)} ${this._text("remove_node")}
        </button>
      </section>
    `;
  }

  private _connection(draft: Flow, link: Connection) {
    const name = nodeTitle(link.to, draft.nodes[link.to]!);
    const remove = this._text("disconnect", { name });
    return html`
      <div class="connection">
        <span class="hint">${this._text(portText(draft.nodes[link.from]!, link.port))}</span>
        <span>${name}</span>
        <button class="round" title=${remove} aria-label=${remove}
          @click=${() => this.session.change(setLink(draft, link, false))}>
          ${icon(mdiClose)}
        </button>
      </div>
    `;
  }

  private _properties(draft: Flow) {
    return html`
      <section class="card properties">
        <h2>${this._text("properties")}</h2>
        <flow-properties .hass=${this.hass} .properties=${draft.properties}
          @properties=${({ detail }: CustomEvent<Settings>) => {
            const alias = String(detail["alias"] ?? draft.flow_id);
            this.session.change({ ...draft, alias, properties: detail }, "properties");
          }}></flow-properties>
        ${this.session.deleting ? this._deleting() : draft.flow_id ? this._delete() : nothing}
      </section>
    `;
  }

  private _delete() {
    return html`
      <button class="plain remove" ?disabled=${this.session.saving}
        @click=${() => this.session.set({ deleting: true })}>
        ${icon(mdiDelete)} ${this._text("delete_flow")}
      </button>
    `;
  }

  private _deleting() {
    return html`
      <div role="alert">
        <p>${this._text("delete_sure", { name: this.flow.alias })}</p>
        <div class="start">
          <button class="plain" @click=${() => this.session.set({ deleting: false })}>
            ${this._text("cancel")}
          </button>
          <button class="plain remove" @click=${() => this._tell("delete")}>
            ${this._text("delete_yes")}
          </button>
        </div>
      </div>
    `;
  }

  private _adding() {
    return html`
      <section class="card add">
        <h2>${this._text("add_node")}</h2>
        <div class="kinds">${DIALOGS.map(
          (kind) => html`
            <flow-settings .hass=${this.hass} .kind=${kind} .narrow=${this.narrow}
              @configs=${(event: CustomEvent<Settings[]>) => this._add(event.detail)}></flow-settings>
          `,
        )}</div>
        <div class="start">
          ${KINDS.map(({ add, icon: path }) =>
            add
              ? html`
                  <button class="plain" @click=${() => this._add([add.config])}>
                    ${icon(path)} ${this._text(add.label)}
                  </button>
                `
              : nothing,
          )}
        </div>
      </section>
    `;
  }

  private _help() {
    return html`
      <section class="card">
        <p class="hint">${this._text(this.narrow ? "edit_help_phone" : "edit_help")}</p>
        ${this.narrow
          ? nothing
          : html`
              <button class="plain" @click=${() => this._tell("arrange")}>
                ${icon(mdiGraphOutline)} ${this._text("arrange")}
              </button>
            `}
      </section>
    `;
  }

  static override styles = [styles, buttonStyles, asideStyles];
}
