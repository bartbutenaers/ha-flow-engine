/**
 * The sidebar next to a drawing, the same on every page. It is loose from the edges, as in
 * the automation editor, and its width is remembered. On a phone it is below the drawing.
 */

import { css, html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { text } from "../strings/index.ts";
import "./flow-resize.ts";
import { recall, remember } from "./remember.ts";

@customElement("flow-side")
export class FlowSide extends LitElement {
  @property() language = "en";
  @property({ type: Boolean, reflect: true }) narrow = false;
  /** How wide somebody made it, in pixels. */
  @state() private _width = Number(recall("sidebar")[0]) || undefined;

  protected override willUpdate(): void {
    this.toggleAttribute("sized", Boolean(this._width));
    if (this._width) this.style.setProperty("--sidebar", `${this._width}px`);
  }

  /** Nothing means the usual width again. */
  private _resized({ detail }: CustomEvent<number | undefined>): void {
    this._width = detail;
    remember("sidebar", detail ? [String(detail)] : []);
  }

  protected override render() {
    return html`
      ${
        this.narrow
          ? nothing
          : html`
              <flow-resize
                title=${text(this.language, "resize")}
                @resized=${this._resized}
              ></flow-resize>
            `
      }
      <slot></slot>
    `;
  }

  static override styles = css`
    /* When nobody chose a width, the toolbar has to fit next to it on one line. */
    :host {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex: none;
      flex-direction: column;
      gap: 12px;
      width: clamp(375px, calc(100% - 780px), 500px);
      padding: 16px 12px 9px 0;
      background: var(--primary-background-color, #fafafa);
    }
    :host([sized]) {
      width: clamp(375px, var(--sidebar), calc(100% - 350px));
    }
    :host([narrow]) {
      flex: 2;
      gap: 0;
      width: auto;
      min-height: 0;
      padding: 0;
      overflow: hidden;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
  `;
}
