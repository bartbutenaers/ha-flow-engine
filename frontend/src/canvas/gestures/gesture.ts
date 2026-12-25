/** Something that people do by dragging in the drawing. Every gesture is a file of its own. */

import type { Drawing, Exit, Point } from "../../layout/index.ts";
import type { View } from "../viewport.ts";

/** Two corners, in the drawing. */
export interface Box {
  from: Point;
  to: Point;
}

/** What a gesture can use of the drawing. */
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
  /** What is being drawn around nodes. */
  box?: Box | undefined;
  /** From a place on the screen to one in the drawing. */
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
  /** A second finger came down, so it was not meant like this. */
  stop?(): void;
}

/** Returns nothing when this press is for another gesture. */
export type Start = (stage: Stage, event: PointerEvent) => Gesture | undefined;

export const pointOf = (event: {
  clientX: number;
  clientY: number;
}): Point => ({
  x: event.clientX,
  y: event.clientY,
});
