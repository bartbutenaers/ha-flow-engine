/** One block next to the drawing. Every card is a file of its own. */

export interface Card<Context> {
  /** If the card is there now. Without this it is always there. */
  shows?(context: Context): boolean;
  render(context: Context): unknown;
}
