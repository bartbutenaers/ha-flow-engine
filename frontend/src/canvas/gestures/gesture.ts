/** Something that people do by dragging in the drawing. Every gesture is a file of its own. */

import type { Drawing, Exit, Point } from "../../layout/index.ts";
import type { View } from "../viewport.ts";

/**
 * A rectangle around nodes, by two opposite corners. Places are those in the drawing,
 * not on the screen.
 */
export interface Box {
  from: Point;
  to: Point;
}

/** What a gesture can see and do. This is `flow-canvas.ts`. */
export interface Stage {
  readonly editing: boolean;
  readonly narrow: boolean;
  readonly snapping: boolean;
  readonly selected: string[];
  readonly drawing: Drawing;
  readonly view: View;
  /** The dot that is being connected, and where the pointer is. */
  from?: Exit | undefined;
  pointer?: Point | undefined;
  /** The rectangle that somebody is drawing to choose nodes. */
  box?: Box | undefined;
  /**
   * Turn a place on the screen into one in the drawing, which can be moved and zoomed.
   */
  inside(point: Point): Point;
  /** The node that this is a part of. */
  nodeAt(target: EventTarget | null): string | undefined;
  /** The node at a place on the screen. */
  nodeUnder(point: Point): string | undefined;
  pan(x: number, y: number): void;
  zoomAt(factor: number, point: Point): void;
  connect(to: string | undefined): void;
  tell(name: string, detail?: unknown): void;
}

export interface Gesture {
  /** `other` is where a second finger is. */
  move(to: Point, from: Point, other?: Point): void;
  /** Let go, at this place. Without one, the browser broke it off. */
  end?(at?: Point): void;
  /**
   * Called instead of `end` when a second finger comes down, because then somebody
   * wants to zoom. Undo what was begun.
   */
  stop?(): void;
}

/**
 * Called when somebody presses the drawing. Returns the gesture, or nothing when this
 * press is for another one.
 */
export type Start = (stage: Stage, event: PointerEvent) => Gesture | undefined;

export const pointOf = (event: {
  clientX: number;
  clientY: number;
}): Point => ({
  x: event.clientX,
  y: event.clientY,
});
