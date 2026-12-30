/**
 * The values of a node that can be clicked while editing, on two rows in the node.
 *
 * They lie on top of the node and not inside it, because the node is a button, and a
 * button cannot hold other buttons.
 */

import { html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";

import type { Point } from "../layout/index.ts";
import type { Value, Values } from "../values/value.ts";

/** A node has room for two rows. */
const MOST = 2;

export interface Pills extends Values {
  id: string;
  place: Point;
  /** The name of the value that is open now. */
  open?: string | undefined;
  click(event: MouseEvent, value: Value): void;
}

export function pills({ id, place, lead, apart, values, open, click }: Pills) {
  const pill = (value: Value) => {
    const { name, label, shown, named } = value;
    const choose = (event: MouseEvent) => click(event, value);
    return html`
      <button
        class=${classMap({ pill: true, empty: !shown, open: name === open })}
        data-value=${name}
        title=${shown ? `${label}: ${shown}` : label}
        aria-haspopup="dialog"
        @click=${choose}
      >
        ${named && shown ? html`<span class="name">${label}</span>` : nothing}
        ${shown || `${label}…`}
      </button>
    `;
  };
  const [first, ...others] = values.slice(0, MOST);
  const more = values.length - MOST;
  // Words that are a name have the first row, and so do words with only one value.
  // Otherwise the first value is behind them.
  const alone = lead && (apart || !others.length);
  return html`
    <div class="pills" data-id=${id} style="left:${place.x}px;top:${place.y}px">
      <div class="row">
        ${lead ? html`<span class="lead" title=${lead}>${lead}</span>` : nothing}
        ${alone ? nothing : pill(first!)}
      </div>
      <div class="row">
        ${alone ? pill(first!) : nothing} ${others.map(pill)}
        ${more > 0 ? html`<span class="more">+${more}</span>` : nothing}
      </div>
    </div>
  `;
}
