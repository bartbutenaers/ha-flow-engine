/** What the buttons on the drawing can use. */
export interface ZoomContext {
  zoomMiddle(factor: number): void;
  /** Show everything, however small that gets. */
  fitAll(): void;
}
