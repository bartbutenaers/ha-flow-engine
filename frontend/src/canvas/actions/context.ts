/** What the buttons on the drawing can see and do. This is `flow-canvas.ts`. */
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
  /** If a node that somebody moves snaps to the grid. */
  readonly snapping: boolean;
  toggleSnap(): void;
}
