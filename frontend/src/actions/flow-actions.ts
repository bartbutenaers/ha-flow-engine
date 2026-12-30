/**
 * A row of buttons, for a list of actions.
 *
 * It knows nothing about what they do. The shortcuts work as long as the row is on the
 * page.
 */

import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";

import { text } from "../strings/index.ts";
import { icon } from "../ui/icons.ts";
import { styles } from "../ui/styles.ts";
import { type Action, type Group, now } from "./action.ts";
import { menu } from "./menu.ts";
import {
  findAction,
  isForPage,
  shortcutOf,
  shortcutText,
} from "./shortcuts.ts";

const MAC = /Mac|iP/.test(navigator.platform);

@customElement("flow-actions")
export class FlowActions<Context> extends LitElement {
  @property() language = "en";
  @property({ attribute: false }) groups: Group<Context>[] = [];
  /**
   * Always redraw. This is often the same object with other values inside, and then Lit
   * would not notice that something changed.
   */
  @property({ attribute: false, hasChanged: () => true }) context!: Context;
  /** Switches all buttons off, such as while the flow is being saved. */
  @property({ type: Boolean }) disabled = false;

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("groups")) this.setAttribute("role", "toolbar");
  }

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this._key);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._key);
  }

  private _key = (event: KeyboardEvent): void => {
    const page = (this.getRootNode() as ShadowRoot).host;
    if (this.disabled || !page || !isForPage(event, page)) return;
    const action = findAction(
      this.groups,
      this.context,
      shortcutOf(event, MAC)
    );
    if (!action) return;
    event.preventDefault();
    action.run?.(this.context);
  };

  protected override render() {
    return this.groups
      .map((group) => group.filter((action) => !action.hidden?.(this.context)))
      .filter((group) => group.length)
      .map(
        (group) =>
          html`<div class="group">
            ${group.map((action) => this._button(action))}
          </div>`
      );
  }

  private _button(action: Action<Context>) {
    const { language, context } = this;
    const label = text(language, now(action.label, context));
    const [shortcut] = action.shortcuts ?? [];
    const title = shortcut
      ? `${label} (${shortcutText(shortcut, language, MAC)})`
      : label;
    const count = action.count?.(context);
    const run = () => action.run?.(context);
    const list = action.menu && `menu-${now(action.label, context)}`;
    return html`
      <button
        class=${classMap({ round: true, danger: Boolean(action.danger) })}
        title=${title}
        aria-label=${label}
        aria-pressed=${ifDefined(action.pressed && (action.pressed(context) ? "true" : "false"))}
        popovertarget=${ifDefined(list)}
        aria-haspopup=${ifDefined(list && "menu")}
        ?disabled=${this.disabled || !(action.enabled?.(context) ?? true)}
        @click=${run}
      >
        ${icon(now(action.icon, context))}
        ${count ? html`<span class="count">${count}</span>` : nothing}
      </button>
      ${list ? menu(list, label, action.menu!(context)) : nothing}
    `;
  }

  static override styles = [
    styles,
    css`
      :host,
      .group {
        display: flex;
        flex: none;
      }
      .group + .group {
        margin-left: 4px;
        padding-left: 4px;
        border-left: 1px solid var(--line);
      }
      /* Buttons for a finger are larger than for a mouse. */
      .round {
        position: relative;
        width: var(--action-size, 44px);
        height: var(--action-size, 44px);
      }
      .round:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .round[aria-pressed="true"] {
        color: var(--busy);
        background: color-mix(in srgb, var(--busy) 16%, transparent);
      }
      .menu {
        /* The browser puts a popover in the middle. See "place" in menu.ts. */
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 4px;
        color: inherit;
        box-shadow: 0 4px 16px rgb(0 0 0 / 25%);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 44px;
        padding: 0 16px 0 12px;
        border: none;
        border-radius: 8px;
        background: none;
        text-align: left;
      }
      .menu button:hover {
        background: color-mix(in srgb, currentColor 10%, transparent);
      }
      .menu span {
        display: grid;
      }
      .danger:not(:disabled) {
        color: var(--bad);
      }
      .count {
        position: absolute;
        top: 2px;
        right: 2px;
        min-width: 16px;
        padding: 0 4px;
        border-radius: 8px;
        background: var(--busy);
        color: var(--text-primary-color, #fff);
        font-size: 11px;
        line-height: 16px;
      }
    `,
  ];
}
