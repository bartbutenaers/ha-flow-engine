/** The blocks next to the drawing, for a list of cards. It does not know what is in them. */

import { LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

import { asideStyles, buttonStyles, styles } from "../ui/styles.ts";
import type { Card } from "./card.ts";

@customElement("flow-cards")
export class FlowCards<Context> extends LitElement {
  @property({ attribute: false }) cards: Card<Context>[] = [];
  /**
   * Always redraw. This is often the same object with other values inside, and then Lit
   * would not notice that something changed.
   */
  @property({ attribute: false, hasChanged: () => true }) context!: Context;
  @property({ type: Boolean, reflect: true }) narrow = false;

  protected override render() {
    const { context } = this;
    // A hidden card leaves an empty place in the list. Without that, Lit would use the
    // fields of one card for the next one, with what somebody typed in there.
    return this.cards.map((card) =>
      (card.shows?.(context) ?? true) ? card.render(context) : nothing
    );
  }

  static override styles = [styles, buttonStyles, asideStyles];
}
