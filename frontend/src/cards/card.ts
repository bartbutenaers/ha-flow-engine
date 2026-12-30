/** One block next to the drawing. Every card is a file of its own. */

export interface Card<Context> {
  /** If the card is there now. Without this it is always there. */
  shows?(context: Context): boolean;
  /** It is about the chosen node, so it can go in the window next to that node. */
  node?: boolean;
  render(context: Context): unknown;
}

/** The cards for the window next to a node, and the ones that stay in the sidebar. */
export const split = <Context>(cards: Card<Context>[]) => ({
  all: cards,
  node: cards.filter((card) => card.node),
  others: cards.filter((card) => !card.node),
});
