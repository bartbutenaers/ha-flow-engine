/** Icons, and which one belongs to what happened. The nodes have their own in `nodes/`. */

import {
  mdiAlertCircle,
  mdiCheckCircle,
  mdiClockOutline,
  mdiCloseCircle,
  mdiMinusCircle,
  mdiProgressClock,
  mdiStopCircle,
} from "@mdi/js";
import { html, svg, type TemplateResult } from "lit";

import type { Outcome } from "../types.ts";

export const icon = (path: string, label?: string): TemplateResult => html`
  <svg
    class="icon"
    viewBox="0 0 24 24"
    role=${label ? "img" : "presentation"}
    aria-label=${label ?? ""}
  >
    ${svg`<path d=${path}></path>`}
  </svg>
`;

export const outcomeIcon: Record<Outcome, string> = {
  not_started: mdiMinusCircle,
  queued: mdiClockOutline,
  running: mdiProgressClock,
  done: mdiCheckCircle,
  yes: mdiCheckCircle,
  no: mdiCloseCircle,
  skipped: mdiMinusCircle,
  stopped: mdiStopCircle,
  cancelled: mdiMinusCircle,
  error: mdiAlertCircle,
};
