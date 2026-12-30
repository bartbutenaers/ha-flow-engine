/**
 * The edge of the sidebar, to make it wider or narrower. It works as in the automation
 * editor: drag it, use the arrow keys, or click twice for the usual width.
 */

import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { styles } from "./styles.ts";

/** Pixels for one press on an arrow key. */
const STEP = 10;

@customElement("flow-resize")
export class FlowResize extends LitElement {
  @property({ type: Boolean, reflect: true }) active = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.tabIndex = 0;
    this.setAttribute("role", "separator");
    this.setAttribute("aria-orientation", "vertical");
  }

  constructor() {
    super();
    this.addEventListener("pointerdown", (event) => {
      this.setPointerCapture(event.pointerId);
      this.active = true;
      event.preventDefault();
    });
    this.addEventListener("pointermove", (event) => {
      if (this.active) this._tell(this._right - event.clientX);
    });
    const stop = () => {
      this.active = false;
    };
    this.addEventListener("pointerup", stop);
    this.addEventListener("pointercancel", stop);
    this.addEventListener("dblclick", () => this._tell());
    this.addEventListener("keydown", (event) => {
      const by = { ArrowLeft: STEP, ArrowRight: -STEP }[event.key];
      if (!by) return;
      event.preventDefault();
      event.stopPropagation();
      this._tell(this._side.offsetWidth + by);
    });
  }

  /** The sidebar that this is the edge of. */
  private get _side(): HTMLElement {
    return (this.getRootNode() as ShadowRoot).host as HTMLElement;
  }

  /** Where the sidebar itself ends. There is some room next to it. */
  private get _right(): number {
    return this._side.getBoundingClientRect().right;
  }

  /** Nothing means the usual width. */
  private _tell(width?: number): void {
    const detail = width && Math.round(width);
    this.dispatchEvent(new CustomEvent("resized", { detail }));
  }

  protected override render() {
    return html`<div></div>`;
  }

  static override styles = [
    styles,
    css`
      :host {
        position: absolute;
        z-index: 1;
        top: 36px;
        bottom: 28px;
        left: -11px;
        display: flex;
        justify-content: center;
        width: 24px;
        outline: none;
        cursor: ew-resize;
        touch-action: none;
      }
      div {
        width: 4px;
        border-radius: 2px;
        background: var(--busy);
        opacity: 0;
        transition: opacity 0.18s ease-in-out;
      }
      :host([active]) div,
      :host(:focus-visible) div {
        opacity: 1;
      }
    `,
  ];
}
