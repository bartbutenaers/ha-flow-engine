import { mdiMapOutline } from "@mdi/js";
import { html } from "lit";

import type { Point } from "../../layout/index.ts";
import "./flow-minimap.ts";
import type { Overlay } from "./overlay.ts";

/** The whole flow in small, to find the way in a large one. */
export const minimap: Overlay = {
  name: "minimap",
  label: "minimap",
  icon: mdiMapOutline,
  render: ({
    hass,
    flow,
    run,
    selected,
    narrow,
    drawing,
    view,
    size,
    centerOn,
  }) => {
    const look = (event: CustomEvent<Point>) => centerOn(event.detail);
    return html`
      <flow-minimap
        .language=${hass.language}
        .nodes=${flow.nodes}
        .run=${run}
        .selected=${selected}
        .narrow=${narrow}
        .drawing=${drawing}
        .view=${view}
        .size=${size}
        @center=${look}
      ></flow-minimap>
    `;
  },
};
