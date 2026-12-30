/**
 * The small window with one value of a node, that opens when somebody clicks it.
 *
 * It is a popover of the browser. So it lies on top of everything, and closes by itself
 * with Escape or a click next to it. Changes are made at once, as in the sidebar.
 */

import { css, html, LitElement } from "lit";
import { customElement, property, query } from "lit/decorators.js";

import type { Hass, Settings } from "../types.ts";
import { styles } from "../ui/styles.ts";
import type { Value } from "../values/value.ts";

/** Pixels between the window and what was clicked, and the edge of the screen. */
const GAP = 8;

@customElement("flow-value")
export class FlowValue extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) value!: Value;
  /** The button on the node. The window is under it, or above when there is no room. */
  @property({ attribute: false }) anchor!: HTMLElement;

  @query("ha-selector") private _selector?: HTMLElement | null;

  /** The field is loaded later, and can grow, such as when a list gets longer. */
  private _resize = new ResizeObserver(() => this.place());

  override connectedCallback(): void {
    super.connectedCallback();
    this.popover = "auto";
    this.setAttribute("role", "dialog");
    this.addEventListener("toggle", this._toggled);
    this._resize.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("toggle", this._toggled);
    this._resize.disconnect();
  }

  protected override firstUpdated(): void {
    this.showPopover();
    this.place();
    // Somebody who clicks a text wants to type at once.
    if ("text" in this.value.selector) void this._focus();
  }

  protected override updated(): void {
    this.setAttribute("aria-label", this.value.label);
  }

  /** Home Assistant loads the field when it is needed, so wait for it. */
  private async _focus(): Promise<void> {
    for (let count = 0; count < 20 && this.isConnected; count++) {
      const field = this._selector?.shadowRoot?.querySelector("#selector");
      if (field?.shadowRoot?.querySelector("ha-input, ha-textarea")) {
        this._selector!.focus();
        return;
      }
      // eslint-disable-next-line no-await-in-loop -- it waits for something to appear
      await new Promise((done) => {
        setTimeout(done, 50);
      });
    }
  }

  /** Enter means ready, but not in a text that can have more lines. */
  private _key(event: KeyboardEvent): void {
    const { text } = this.value.selector as { text?: { multiline?: boolean } };
    if (event.key === "Enter" && text && !text.multiline) this.hidePopover();
  }

  private _toggled = (event: ToggleEvent): void => {
    if (event.target === this && event.newState === "closed") {
      this.dispatchEvent(new CustomEvent("closed"));
    }
  };

  /** Go to the button. Called again when the drawing moves below it. */
  place(): void {
    // The button is gone when the value was made empty. Then stay where we are.
    if (!this.anchor.isConnected) return;
    const at = this.anchor.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = this;
    const below = at.bottom + GAP;
    const fits = below + height + GAP <= window.innerHeight;
    const x = Math.min(at.left, window.innerWidth - width - GAP);
    this.style.left = `${Math.max(GAP, x)}px`;
    this.style.top = `${Math.max(GAP, fits ? below : at.top - GAP - height)}px`;
  }

  private _changed(event: CustomEvent<{ value?: unknown }>): void {
    event.stopPropagation();
    const detail: Settings = this.value.change(event.detail.value);
    this.dispatchEvent(new CustomEvent("changed", { detail }));
  }

  protected override render() {
    const { label, selector, value } = this.value;
    return html`
      <ha-selector
        .hass=${this.hass}
        .label=${label}
        .selector=${selector}
        .value=${value}
        .required=${false}
        @value-changed=${this._changed}
        @keydown=${this._key}
      ></ha-selector>
    `;
  }

  static override styles = [
    styles,
    css`
      :host {
        position: fixed;
        inset: auto;
        box-sizing: border-box;
        width: 360px;
        max-width: calc(100vw - 16px);
        max-height: calc(100vh - 16px);
        margin: 0;
        padding: 16px;
        overflow: auto;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: var(--card);
        box-shadow: 0 4px 20px rgb(0 0 0 / 25%);
      }
    `,
  ];
}
