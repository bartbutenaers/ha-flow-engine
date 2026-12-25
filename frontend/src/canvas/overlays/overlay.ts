/**
 * Something extra on or behind the drawing, that people can show or hide.
 *
 * Every overlay is a file of its own. It gets its button by being in the list.
 */

import type { Drawing, Point, Size } from "../../layout/index.ts";
import type { TextKey } from "../../strings/index.ts";
import type { Flow, Hass, Run } from "../../types.ts";
import type { View } from "../viewport.ts";

export interface OverlayContext {
  hass: Hass;
  flow: Flow;
  run?: Run | undefined;
  selected: string[];
  narrow: boolean;
  drawing: Drawing;
  /** What is on the screen, and how large that is. */
  view: View;
  size: Size;
  /** Bring a place in the drawing to the middle. */
  centerOn(point: Point): void;
}

export interface Overlay {
  /** By this name the browser remembers if it is shown. */
  name: string;
  label: TextKey;
  icon: string;
  /** Under the nodes, instead of on top of everything. */
  behind?: boolean;
  /** Not on a phone. */
  wide?: boolean;
  render(context: OverlayContext): unknown;
}
