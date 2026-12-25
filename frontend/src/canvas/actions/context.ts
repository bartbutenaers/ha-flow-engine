/** What the buttons on the drawing can use. */
export interface CanvasContext {
  readonly editing: boolean;
  readonly narrow: boolean;
  zoomMiddle(factor: number): void;
  /** Show everything, however small that gets. */
  fitAll(): void;
  /** The names of the overlays that are shown. */
  readonly shown: string[];
  /** Show or hide an overlay. */
  toggle(name: string): void;
  /** Moved nodes snap to the grid. */
  readonly snapping: boolean;
  toggleSnap(): void;
}
