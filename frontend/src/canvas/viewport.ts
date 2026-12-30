/**
 * Works out which part of the drawing is on the screen, and how large.
 *
 * Only sums, that need no browser. So they can be tested on their own.
 */

import type { Drawing, Point, Size } from "../layout/index.ts";

export interface View extends Point {
  zoom: number;
}

export const NODE = { width: 230, height: 84 };
const MARGIN = 24;
/** Small enough to see several flows at once on a phone. */
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 2;

const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));

/**
 * Find the zoom and position to show the drawing. With `all` everything is visible,
 * however small that gets.
 */
export function fit(
  space: Size,
  drawing: Drawing,
  start: Point,
  narrow: boolean,
  all: boolean
): View {
  const { width, height } = space;
  const whole = Math.min(
    (width - 2 * MARGIN) / drawing.width,
    (height - 2 * MARGIN) / drawing.height
  );
  // Rather start at the triggers than make everything too small to read.
  const zoom = clamp(whole, all ? MIN_ZOOM : 0.85, 1);
  // What does not fit starts at the beginning, or has the trigger in the middle.
  const place = (
    room: number,
    size: number,
    first: boolean,
    at: number,
    half: number
  ) => {
    if (size * zoom <= room - 2 * MARGIN) return (room - size * zoom) / 2;
    return first ? MARGIN : room / 2 - (at + half) * zoom;
  };
  return {
    x: place(width, drawing.width, !narrow, start.x, NODE.width / 2),
    y: place(height, drawing.height, narrow, start.y, NODE.height / 2),
    zoom,
  };
}

/** Zoom, while the given point stays where it is. */
export function zoomAt(
  { x: left, y: top, zoom }: View,
  factor: number,
  { x, y }: Point
): View {
  const next = clamp(zoom * factor, MIN_ZOOM, MAX_ZOOM);
  const scale = next / zoom;
  return { x: x - (x - left) * scale, y: y - (y - top) * scale, zoom: next };
}

/** The place in the drawing that is in the middle of the screen. */
export const middleOf = (
  { x, y, zoom }: View,
  { width, height }: Size
): Point => ({
  x: (width / 2 - x) / zoom,
  y: (height / 2 - y) / zoom,
});

/** Bring a place in the drawing to the middle of the screen. */
export const centerOn = (
  { zoom }: View,
  { x, y }: Point,
  { width, height }: Size
): View => ({
  x: width / 2 - x * zoom,
  y: height / 2 - y * zoom,
  zoom,
});

/**
 * How far to move the drawing until a whole node is visible. Zero when it is already.
 */
export function toSee({ x, y, zoom }: View, place: Point, space: Size): Point {
  const shift = (at: number, size: number, room: number) =>
    at < MARGIN ? MARGIN - at : Math.min(0, room - MARGIN - at - size * zoom);
  return {
    x: shift(x + place.x * zoom, NODE.width, space.width),
    y: shift(y + place.y * zoom, NODE.height, space.height),
  };
}

/** A node or window as it is on the screen, in pixels from the corner of the drawing. */
export type Rect = Point & Size;

/** Wide enough for the settings editor of Home Assistant. */
export const BESIDE = 400;
/** Between a node and the window next to it. */
const GAP = 16;
/** Between that window and the edge of the drawing. */
const EDGE = 12;

/**
 * Where the window with settings goes: right of its node, or left when there is only
 * room on that side. Its top is next to that of the node, unless it has to move up or
 * down to stay on the screen. `space` is the part of the screen that nothing covers.
 */
export function beside(node: Rect, height: number, space: Rect): Point {
  const right = node.x + node.width + GAP;
  const left = node.x - GAP - BESIDE;
  const last = space.x + space.width - EDGE - BESIDE;
  const x =
    right > last && left >= space.x + EDGE ? left : Math.min(right, last);
  const lowest = space.y + space.height - EDGE - height;
  return {
    x: Math.max(x, space.x + EDGE),
    y: Math.max(Math.min(node.y, lowest), space.y + EDGE),
  };
}

/**
 * How far to move the drawing sideways so that the window fits next to its node. Zero
 * when it already fits on one side.
 */
export function roomBeside(node: Rect, space: Rect): number {
  const free = GAP + BESIDE + EDGE;
  const right = space.x + space.width - node.x - node.width;
  if (right >= free || node.x - space.x >= free) return 0;
  // Never move the node itself off the screen.
  return Math.max(right - free, Math.min(0, space.x + EDGE - node.x));
}
