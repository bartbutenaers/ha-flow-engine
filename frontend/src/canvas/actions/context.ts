/** What the buttons on the drawing can use. */
export interface CanvasContext {
  zoomMiddle(factor: number): void;
  /** Show everything, however small that gets. */
  fitAll(): void;
  /** The names of the overlays that are shown. */
  readonly shown: string[];
  /** Show or hide an overlay. */
  toggle(name: string): void;
}
