/** What dragging does. A new gesture is a file here, and a line below. */

import { connect } from "./connect.ts";
import type { Start } from "./gesture.ts";
import { moveNodes } from "./move-nodes.ts";
import { pan } from "./pan.ts";
import { selectBox } from "./select-box.ts";

/** The first that starts counts, so moving the drawing is last. */
export const GESTURES: Start[] = [connect, moveNodes, selectBox, pan];
