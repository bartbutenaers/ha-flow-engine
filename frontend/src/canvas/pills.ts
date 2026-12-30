/**
 * What is under the name of a node: a row with what it does or what happened there, and a
 * row with its values. While editing, the values and the name can be clicked.
 *
 * They lie on top of the node and not inside it, because the node is a button, and a
 * button cannot hold other buttons.
 */

import { html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";

import type { Point } from "../layout/index.ts";
import type { Value } from "../values/value.ts";

/** As many values as fit on one row. */
const MOST = 2;
/** So many letters always fit next to another value. */
const SHORT = 6;

export interface Pills {
  id: string;
  place: Point;
  /** What the node does, or what happened there. */
  lead: string;
  values: Value[];
  /** Shown less clearly, as the node below it. */
  faint: boolean;
  /** Only when somebody can change the node here. */
  edit?:
    | {
        /** The name of the node, that can be clicked too. */
        title: Value;
        /** The name of the value that is open now. */
        open: string | undefined;
        click(event: MouseEvent, value: Value): void;
      }
    | undefined;
}

export function pills({ id, place, lead, values, faint, edit }: Pills) {
  const pill = (value: Value) => {
    const { name, label, shown, named } = value;
    const inside = html`
      ${named && shown ? html`<span class="name">${label}</span>` : nothing}
      <span class="value">${shown || `${label}…`}</span>
    `;
    const kind = {
      pill: true,
      short: !named && shown.length > 0 && shown.length <= SHORT,
    };
    if (!edit) return html`<span class=${classMap(kind)}>${inside}</span>`;
    const choose = (event: MouseEvent) => edit.click(event, value);
    return html`
      <button
        class=${classMap({ ...kind, empty: !shown, open: name === edit.open })}
        data-value=${name}
        title=${shown ? `${label}: ${shown}` : label}
        aria-haspopup="dialog"
        @click=${choose}
      >
        ${inside}
      </button>
    `;
  };
  const rename = () => {
    const { title, open, click } = edit!;
    const choose = (event: MouseEvent) => click(event, title);
    const label = `${title.label}: ${title.shown}`;
    return html`
      <button
        class=${classMap({ rename: true, open: title.name === open })}
        data-value=${title.name}
        title=${label}
        aria-label=${label}
        aria-haspopup="dialog"
        @click=${choose}
      >
        ${title.shown}
      </button>
    `;
  };
  // Nothing to fill in here, so an empty value does not help who only looks.
  const shown = edit ? values : values.filter((value) => value.shown);
  const more = shown.length - MOST;
  return html`
    <div
      class=${classMap({ pills: true, faint })}
      data-id=${id}
      style="left:${place.x}px;top:${place.y}px"
    >
      ${edit ? rename() : nothing}
      <div class=${classMap({ lead: true, alone: !shown.length })}>${lead}</div>
      ${
        shown.length
          ? html`
              <div class="row">
                ${shown.slice(0, MOST).map(pill)}
                ${more > 0 ? html`<span class="more">+${more}</span>` : nothing}
              </div>
            `
          : nothing
      }
    </div>
  `;
}
