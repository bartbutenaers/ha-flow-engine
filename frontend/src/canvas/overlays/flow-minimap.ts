/**
 * All nodes in small, with a frame around what is on the screen.
 *
 * It only tells where somebody wants to look, with `center`. The drawing itself moves.
 */

import { css, html, LitElement, nothing, svg } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import { lastStep } from "../../explain.ts";
import type { Drawing, Point, Size } from "../../layout/index.ts";
import { kindOf } from "../../nodes/index.ts";
import { text } from "../../strings/index.ts";
import type { FlowNodes, Run } from "../../types.ts";
import { styles } from "../../ui/styles.ts";
import { middleOf, NODE, type View } from "../viewport.ts";

/** Room around the nodes, or their edge would be cut off. */
const MARGIN = 40;

@customElement("flow-minimap")
export class FlowMinimap extends LitElement {
  @property() language = "en";
  @property({ attribute: false }) nodes: FlowNodes = {};
  @property({ attribute: false }) run?: Run;
  @property({ attribute: false }) selected: string[] = [];
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) drawing!: Drawing;
  @property({ attribute: false }) view!: View;
  @property({ attribute: false }) size!: Size;
  @query("svg") private _svg!: SVGSVGElement;

  /**
   * How far from the middle somebody grabbed the frame. Otherwise the frame jumps to
   * the pointer at the first move.
   */
  private _grip?: Point | undefined;

  /** The place of the pointer in the drawing. */
  private _at(event: PointerEvent): Point {
    const matrix = this._svg.getScreenCTM()!.inverse();
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix
    );
    return { x, y };
  }

  private _down(event: PointerEvent): void {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // Keep following it outside of the map.
    this._svg.setPointerCapture(event.pointerId);
    const at = this._at(event);
    const middle = middleOf(this.view, this.size);
    const inside =
      event.target instanceof Element && event.target.matches(".frame");
    this._grip = inside
      ? { x: middle.x - at.x, y: middle.y - at.y }
      : { x: 0, y: 0 };
    this._drag(event);
  }

  private _drag(event: PointerEvent): void {
    if (!this._grip) return;
    const { x, y } = this._at(event);
    const detail: Point = { x: x + this._grip.x, y: y + this._grip.y };
    this.dispatchEvent(new CustomEvent("center", { detail }));
  }

  private _up(): void {
    this._grip = undefined;
  }

  protected override render() {
    const { drawing, view, size } = this;
    if (!drawing.width) return nothing;
    const box = [
      -MARGIN,
      -MARGIN,
      drawing.width + 2 * MARGIN,
      drawing.height + 2 * MARGIN,
    ];
    // Hidden for a screen reader: with Tab, the nodes themselves come into view.
    return html`
      <div
        class="card"
        title=${text(this.language, "minimap_help")}
        aria-hidden="true"
      >
        <svg
          viewBox=${box.join(" ")}
          @pointerdown=${this._down}
          @pointermove=${this._drag}
          @pointerup=${this._up}
          @pointercancel=${this._up}
        >
          ${drawing.links.map(({ path }) => svg`<path d=${path}></path>`)}
          ${[...drawing.nodes].map(([id, place]) => this._node(id, place))}
          <rect
            class="frame"
            x=${-view.x / view.zoom}
            y=${-view.y / view.zoom}
            width=${size.width / view.zoom}
            height=${size.height / view.zoom}
          ></rect>
        </svg>
      </div>
    `;
  }

  private _node(id: string, { x, y }: Point) {
    const node = this.nodes[id];
    if (!node) return nothing;
    const { run } = this;
    const classes = {
      node: true,
      selected: this.selected.includes(id),
      quiet: run ? !run.visits[id] : !node.enabled,
      failed: Boolean(run) && lastStep(run!, id)?.outcome === "error",
    };
    return svg`
      <rect class=${classMap(classes)} style="--tint:${kindOf(node).color}"
        x=${x} y=${y} width=${NODE.width} height=${NODE.height} rx="12"></rect>`;
  }

  static override styles = [
    styles,
    css`
      :host {
        position: absolute;
        bottom: 12px;
        left: 12px;
      }
      .card {
        overflow: hidden;
        line-height: 0;
      }
      svg {
        width: 200px;
        height: 120px;
        cursor: pointer;
        touch-action: none;
      }
      /* The zoom buttons need the rest. */
      :host([narrow]) svg {
        width: 130px;
        height: 100px;
      }
      path {
        fill: none;
        stroke: var(--quiet);
        stroke-width: 1;
        opacity: 0.5;
        vector-effect: non-scaling-stroke;
        pointer-events: none;
      }
      .node {
        fill: var(--tint);
        pointer-events: none;
      }
      .quiet {
        opacity: 0.35;
      }
      .failed {
        fill: var(--bad);
      }
      .selected {
        stroke: var(--primary-text-color, #212121);
        stroke-width: 2;
        vector-effect: non-scaling-stroke;
      }
      .frame {
        fill: color-mix(in srgb, var(--busy) 12%, transparent);
        stroke: var(--busy);
        stroke-width: 2;
        vector-effect: non-scaling-stroke;
        cursor: grab;
      }
      .frame:active {
        cursor: grabbing;
      }
    `,
  ];
}
