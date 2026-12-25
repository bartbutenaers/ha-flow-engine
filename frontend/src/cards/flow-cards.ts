/** The blocks next to the drawing, for a list of cards. It does not know what is in them. */

import { LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

import { asideStyles, buttonStyles, styles } from "../ui/styles.ts";
import type { Card } from "./card.ts";

@customElement("flow-cards")
export class FlowCards<Context> extends LitElement {
  @property({ attribute: false }) cards: Card<Context>[] = [];
  /** Can be the same object every time, with other things in it. */
  @property({ attribute: false, hasChanged: () => true }) context!: Context;
  @property({ type: Boolean, reflect: true }) narrow = false;

  protected override render() {
    const { context } = this;
    // Every card keeps its own place, or Lit would mix up what is filled in.
    return this.cards.map((card) =>
      (card.shows?.(context) ?? true) ? card.render(context) : nothing,
    );
  }

  static override styles = [styles, buttonStyles, asideStyles];
}
