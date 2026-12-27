/** What dragging does. A new gesture is a file here, and a line below. */

import { connect } from "./connect.ts";
import type { Start } from "./gesture.ts";
import { moveNodes } from "./move-nodes.ts";
import { pan } from "./pan.ts";
import { selectBox } from "./select-box.ts";

/**
 * All are asked in this order, and the first one that accepts gets the press. Moving
 * the drawing accepts everything, so it is last.
 */
export const GESTURES: Start[] = [connect, moveNodes, selectBox, pan];
