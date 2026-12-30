/** A window with a flow as it is in flows.yaml, to read and to copy. */

import { mdiClose, mdiContentCopy } from "@mdi/js";
import { css, html, LitElement } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

import { text, type TextKey } from "../strings/index.ts";
import type { Hass } from "../types.ts";
import { copy } from "./copy.ts";
import { icon } from "./icons.ts";
import { buttonStyles, styles } from "./styles.ts";

@customElement("flow-yaml")
export class FlowYaml extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property() yaml = "";
  /** There are changes in it that are not in the file yet. */
  @property({ type: Boolean }) unsaved = false;
  /** On the button, because a message of Home Assistant would be behind this window. */
  @state() private _answer: TextKey = "copy";
  @query("dialog") private _dialog!: HTMLDialogElement;
  @query("pre") private _pre!: HTMLElement;

  protected override firstUpdated(): void {
    this._dialog.showModal();
  }

  private _close(): void {
    this._dialog.close();
  }

  private _closed(): void {
    this.dispatchEvent(new CustomEvent("closed"));
  }

  /** A click next to the window closes it. That click is on the dialog itself. */
  private _click(event: MouseEvent): void {
    if (event.target === this._dialog) this._close();
  }

  private async _copy(): Promise<void> {
    // After a failure the text is selected, so that the keys to copy work.
    const done = await copy(this.yaml, this._pre);
    this._answer = done ? "yaml_copied" : "yaml_not_copied";
  }

  protected override render() {
    const { language } = this.hass;
    const close = text(language, "close");
    return html`
      <dialog
        aria-labelledby="title"
        @close=${this._closed}
        @click=${this._click}
      >
        <div class="window">
          <header>
            <h2 id="title">YAML</h2>
            <button
              class="round"
              title=${close}
              aria-label=${close}
              @click=${this._close}
            >
              ${icon(mdiClose)}
            </button>
          </header>
          <p>${text(language, this.unsaved ? "yaml_unsaved" : "yaml_saved")}</p>
          <pre tabindex="0">${this.yaml}</pre>
          <footer>
            <button class="plain" @click=${this._copy}>
              ${icon(mdiContentCopy)} ${text(language, this._answer)}
            </button>
          </footer>
        </div>
      </dialog>
    `;
  }

  static override styles = [
    styles,
    buttonStyles,
    css`
      dialog {
        width: min(720px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100dvh - 32px);
        padding: 0;
        overflow: hidden;
        border: none;
        border-radius: 16px;
        background: var(--card);
        color: inherit;
        box-shadow: 0 8px 32px rgb(0 0 0 / 35%);
      }
      dialog::backdrop {
        background: rgb(0 0 0 / 40%);
      }
      .window {
        display: flex;
        flex-direction: column;
        max-height: calc(100dvh - 32px);
        padding: 12px 20px 20px;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-right: -10px;
      }
      h2 {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
      }
      p {
        margin: 0 0 12px;
        color: var(--quiet);
      }
      pre {
        flex: 1;
        min-height: 0;
        margin: 0;
        padding: 12px;
        overflow: auto;
        border-radius: 8px;
        background: color-mix(in srgb, var(--quiet) 10%, transparent);
        font-family: var(--ha-font-family-code, monospace);
        font-size: 13px;
        user-select: text;
        -webkit-user-select: text;
      }
      footer {
        display: flex;
        margin-top: 16px;
      }
    `,
  ];
}
