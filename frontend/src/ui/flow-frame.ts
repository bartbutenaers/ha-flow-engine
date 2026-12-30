/**
 * The panel around settings, that looks like the sidebar of the automation editor.
 *
 * That sidebar itself is only loaded together with the automation editor, so this one
 * copies how it looks: one panel over the full height, with a title that stays at the top
 * while the settings scroll below it.
 */

import { mdiClose } from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

import { icon } from "./icons.ts";
import { styles } from "./styles.ts";

@customElement("flow-frame")
export class FlowFrame extends LitElement {
  @property() heading = "";
  @property() subheading = "";
  /** The text of the button to close it. Without a text there is no button. */
  @property() close = "";
  /** It is about the chosen node, so it has a border in the same color. */
  @property({ type: Boolean, reflect: true }) chosen = false;
  @property({ type: Boolean, reflect: true }) narrow = false;

  private _close(): void {
    this.dispatchEvent(new CustomEvent("closed"));
  }

  protected override render() {
    return html`
      <header>
        ${
          this.close
            ? html`
                <button
                  class="round"
                  title=${this.close}
                  aria-label=${this.close}
                  @click=${this._close}
                >
                  ${icon(mdiClose)}
                </button>
              `
            : nothing
        }
        <div class="names">
          <h2>${this.heading}</h2>
          ${this.subheading ? html`<p>${this.subheading}</p>` : nothing}
        </div>
      </header>
      <div class="content"><slot></slot></div>
    `;
  }

  static override styles = [
    styles,
    css`
      /* The menu of Home Assistant is placed in here too, see flow-settings.ts. */
      :host {
        position: relative;
        display: flex;
        flex: 1 1 0;
        flex-direction: column;
        min-height: 0;
        overflow: hidden;
        border: 1px solid var(--line);
        border-radius: var(
          --ha-dialog-border-radius,
          var(--ha-border-radius-2xl, 20px)
        );
        background: var(--card);
      }
      :host([chosen]) {
        border: 2px solid var(--busy);
      }
      :host([narrow]) {
        border: none;
        border-radius: 0;
      }
      header {
        display: flex;
        flex: none;
        align-items: center;
        min-height: 68px;
        padding: 0 56px 0 8px;
      }
      .round {
        flex: none;
        width: 48px;
        height: 48px;
        margin-right: 4px;
      }
      .names {
        min-width: 0;
      }
      .names:first-child {
        padding-left: 8px;
      }
      h2,
      p {
        margin: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      h2 {
        font-size: 20px;
        font-weight: 500;
        line-height: 24px;
      }
      p {
        color: var(--quiet);
      }
      .content {
        flex: 1;
        min-height: 0;
        padding: 0 16px 32px;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
    `,
  ];
}
