/**
 * The window next to the chosen node, for its settings or what happened there.
 *
 * What is in it comes from the page. So it is the same for every type of node, and the
 * page can also show the same cards in the sidebar when there is no room.
 */

import { mdiClose } from "@mdi/js";
import { css, html, LitElement } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

import { icon } from "../ui/icons.ts";
import { styles } from "../ui/styles.ts";
import { beside, BESIDE, type Rect } from "./viewport.ts";

@customElement("flow-beside")
export class FlowBeside extends LitElement {
  /** Where the node is on the screen. */
  @property({ attribute: false }) node!: Rect;
  /** The part of the screen that is free. */
  @property({ attribute: false }) space!: Rect;
  /** The text of the button to close it. */
  @property() close = "";

  /**
   * It is only known after drawing, and changes when somebody opens a part of the
   * settings. Then the window can have to move up.
   */
  @state() private _height = 0;
  @query("section") private _section!: HTMLElement;
  private _resize = new ResizeObserver(() => {
    this._height = this._section.offsetHeight;
  });

  protected override firstUpdated(): void {
    this._resize.observe(this._section);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Home Assistant can take the page away, and put the same one back later.
    if (this.hasUpdated) this._resize.observe(this._section);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
  }

  private _close(): void {
    this.dispatchEvent(new CustomEvent("closed"));
  }

  protected override render() {
    const { x, y } = beside(this.node, this._height, this.space);
    return html`
      <section
        class="card"
        style="left:${Math.round(x)}px;top:${Math.round(y)}px;
        max-height:${this.space.height - 24}px"
      >
        <button
          class="round"
          title=${this.close}
          aria-label=${this.close}
          @click=${this._close}
        >
          ${icon(mdiClose)}
        </button>
        <div class="cards"><slot></slot></div>
      </section>
    `;
  }

  static override styles = [
    styles,
    css`
      section {
        position: absolute;
        display: flex;
        flex-direction: column;
        width: ${BESIDE}px;
        background: var(--primary-background-color, #fafafa);
        box-shadow: 0 4px 20px rgb(0 0 0 / 25%);
      }
      .round {
        flex: none;
        align-self: flex-end;
        width: 36px;
        height: 36px;
        margin: 4px 4px 0 0;
      }
      .cards {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 0;
        padding: 4px 12px 12px;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
    `,
  ];
}
