/** Draw one node, with what happened there in the shown run. */

import { html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";

import { describeNode, explainNode, lastStep, nodeTitle } from "../explain.ts";
import type { Point } from "../layout/index.ts";
import { kindOf } from "../nodes/index.ts";
import { text } from "../strings/index.ts";
import type { FlowNode, Hass, Run } from "../types.ts";
import { icon, outcomeIcon } from "../ui/icons.ts";

interface Card {
  id: string;
  node: FlowNode;
  place: Point;
  run?: Run | undefined;
  selected: boolean;
  /** The name can be clicked, so it has to be in its fixed place, see `pills.ts`. */
  named: boolean;
  /** There are values on top of the node. They replace the words. */
  pills: boolean;
  /**
   * Somebody is making a connection, and it cannot end here. The node is shown faint.
   */
  refused: boolean;
  click(event: MouseEvent): void;
  focus(): void;
}

export function nodeCard(
  hass: Hass,
  { id, node, place, run, selected, named, pills, refused, click, focus }: Card
) {
  const kind = kindOf(node);
  const visits = run?.visits[id] ?? 0;
  const outcome = run ? lastStep(run, id)?.outcome : undefined;
  const line = run
    ? explainNode(hass, id, node, run)
    : describeNode(hass, node);
  return html`
    <button
      class=${classMap({
        node: true,
        card: true,
        [`is-${outcome}`]: Boolean(outcome),
        unreached: Boolean(run) && !visits,
        disabled: !node.enabled,
        selected,
        named,
        refused,
      })}
      data-id=${id}
      style="left:${place.x}px;top:${place.y}px;--tint:${kind.color}"
      aria-pressed=${selected ? "true" : "false"}
      title=${line}
      @click=${click}
      @focus=${focus}
    >
      <span class="kind"
        >${icon(kind.icon, text(hass.language, kind.label))}</span
      >
      <span class="words">
        <span class="title">${nodeTitle(id, node)}</span>
        ${
          pills
            ? nothing
            : html`<span class="line">
                ${!run && !node.enabled ? text(hass.language, "disabled") : line}
              </span>`
        }
      </span>
      ${
        outcome
          ? html`
              <span class="badge outcome-${outcome}">
                ${icon(outcomeIcon[outcome])}
                ${visits > 1 ? html`<span class="count">${visits}×</span>` : nothing}
              </span>
            `
          : nothing
      }
    </button>
  `;
}
