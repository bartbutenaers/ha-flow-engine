/** The drawing of a flow, to pan and zoom, with one run shown on it. */

import { mdiFitToScreenOutline, mdiMinus, mdiPlus } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues, svg } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { repeat } from "lit/directives/repeat.js";

import { describeNode, explainNode, lastStep, nodeTitle } from "./explain.ts";
import { draw, type Drawing, type Point } from "./layout.ts";
import { text, type TextKey } from "./strings.ts";
import type { Flow, FlowNode, Hass, Port, Run } from "./types.ts";
import { icon, nodeIcon, outcomeIcon, styles } from "./ui.ts";

const NODE = { width: 230, height: 84 };
const MARGIN = 24;
const MIN_ZOOM = 0.2;
const MAX_ZOOM = 2;
/** Movement in pixels before a press on a node becomes a drag. */
const SLOP = 5;

/** The word next to a connection. `next` speaks for itself. */
function linkText(node: FlowNode, port: Port): TextKey {
  if (port === "on_error") return "error";
  if (node.type === "repeat") return port === "then" ? "again" : "finished";
  if (node.type === "condition") return port === "then" ? "yes" : "no";
  return "late";
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

@customElement("flow-canvas")
export class FlowCanvas extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property({ attribute: false }) run?: Run;
  @property() selected?: string;
  @property({ type: Boolean, reflect: true }) narrow = false;

  @state() private _view = { x: 0, y: 0, zoom: 1 };
  @query(".stage") private _stage!: HTMLElement;

  private _drawing: Drawing = draw({}, NODE);
  private _pointers = new Map<number, Point>();
  private _pressed?: Point;
  private _dragging = false;
  /** Follow the size of the screen until the person moves the drawing. */
  private _untouched = true;
  private _resize = new ResizeObserver(() => this._untouched && this._fit());

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("flow") || changed.has("narrow")) {
      const old = changed.get("flow");
      if (changed.has("narrow") || old?.nodes !== this.flow.nodes) {
        this._drawing = draw(this.flow.nodes, NODE, this.narrow, this.flow.layout);
        this._untouched = true;
      }
    }
  }

  protected override firstUpdated(): void {
    this._resize.observe(this._stage);
    // Not passive, because the page must not scroll or zoom along.
    this._stage.addEventListener("wheel", this._wheel, { passive: false });
  }

  protected override updated(changed: PropertyValues<this>): void {
    if ((changed.has("flow") || changed.has("narrow")) && this._untouched) this._fit();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.hasUpdated) this._resize.observe(this._stage);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
  }

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  /** Show the drawing, and all of it if asked, however small that gets. */
  private _fit(all = false): void {
    const { width, height } = this._stage.getBoundingClientRect();
    const drawing = this._drawing;
    if (!width || !height || !drawing.width) return;
    const whole = Math.min(
      (width - 2 * MARGIN) / drawing.width,
      (height - 2 * MARGIN) / drawing.height,
    );
    // Rather start at the triggers than make everything too small to read.
    const zoom = clamp(whole, all ? MIN_ZOOM : 0.85, 1);
    const first = Object.keys(this.flow.nodes).find(
      (id) => this.flow.nodes[id]!.type === "trigger",
    );
    const trigger = (first && drawing.nodes.get(first)) || { x: 0, y: 0 };
    // What does not fit starts at the beginning, or has the trigger in the middle.
    const place = (space: number, size: number, start: boolean, at: number, half: number) => {
      if (size * zoom <= space - 2 * MARGIN) return (space - size * zoom) / 2;
      return start ? MARGIN : space / 2 - (at + half) * zoom;
    };
    this._view = {
      x: place(width, drawing.width, !this.narrow, trigger.x, NODE.width / 2),
      y: place(height, drawing.height, this.narrow, trigger.y, NODE.height / 2),
      zoom,
    };
  }

  private _zoomAt(factor: number, x: number, y: number): void {
    const { x: left, y: top, zoom } = this._view;
    const next = clamp(zoom * factor, MIN_ZOOM, MAX_ZOOM);
    const scale = next / zoom;
    this._untouched = false;
    this._view = { x: x - (x - left) * scale, y: y - (y - top) * scale, zoom: next };
  }

  private _zoomMiddle(factor: number): void {
    const { width, height } = this._stage.getBoundingClientRect();
    this._zoomAt(factor, width / 2, height / 2);
  }

  private _wheel = (event: WheelEvent): void => {
    event.preventDefault();
    const box = this._stage.getBoundingClientRect();
    if (event.ctrlKey || event.metaKey) {
      this._zoomAt(Math.exp(-event.deltaY / 200), event.clientX - box.x, event.clientY - box.y);
    } else {
      this._move(-event.deltaX, -event.deltaY);
    }
  };

  private _move(x: number, y: number): void {
    this._untouched = false;
    this._view = { ...this._view, x: this._view.x + x, y: this._view.y + y };
  }

  private _down(event: PointerEvent): void {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const point = { x: event.clientX, y: event.clientY };
    this._pointers.set(event.pointerId, point);
    if (this._pointers.size === 1) {
      this._pressed = point;
      this._dragging = false;
    }
  }

  private _drag(event: PointerEvent): void {
    const old = this._pointers.get(event.pointerId);
    if (!old) return;
    const point = { x: event.clientX, y: event.clientY };
    if (!this._dragging && this._pressed) {
      if (Math.hypot(point.x - this._pressed.x, point.y - this._pressed.y) < SLOP) return;
      this._dragging = true;
      this._stage.setPointerCapture(event.pointerId);
    }
    const others = [...this._pointers].filter(([id]) => id !== event.pointerId);
    this._pointers.set(event.pointerId, point);
    const other = others[0]?.[1];
    if (!other) {
      this._move(point.x - old.x, point.y - old.y);
      return;
    }
    const box = this._stage.getBoundingClientRect();
    const spread = (a: Point) => Math.hypot(a.x - other.x, a.y - other.y) || 1;
    this._move((point.x - old.x) / 2, (point.y - old.y) / 2);
    this._zoomAt(
      spread(point) / spread(old),
      (point.x + other.x) / 2 - box.x,
      (point.y + other.y) / 2 - box.y,
    );
  }

  private _up(event: PointerEvent): void {
    this._pointers.delete(event.pointerId);
  }

  private _click(event: MouseEvent, id?: string): void {
    event.stopPropagation();
    // The end of a drag is not a choice.
    if (this._dragging) {
      this._dragging = false;
      return;
    }
    this.dispatchEvent(new CustomEvent("node-selected", { detail: id }));
  }

  /** With the keyboard, bring the node into view. */
  private _focus(id: string): void {
    const place = this._drawing.nodes.get(id);
    if (!place || this._pointers.size) return;
    // The browser must not scroll what is moved with a transform.
    this._stage.scrollTo(0, 0);
    const { width, height } = this._stage.getBoundingClientRect();
    const { x, y, zoom } = this._view;
    const shift = (at: number, size: number, space: number) =>
      at < MARGIN ? MARGIN - at : Math.min(0, space - MARGIN - at - size * zoom);
    const dx = shift(x + place.x * zoom, NODE.width, width);
    const dy = shift(y + place.y * zoom, NODE.height, height);
    if (dx || dy) this._move(dx, dy);
  }

  protected override render() {
    const { x, y, zoom } = this._view;
    const drawing = this._drawing;
    const taken = new Set(this.run?.links.map((link) => link.join(" ")));
    const links = drawing.links.map((link) => ({
      ...link,
      taken: taken.has(`${link.from} ${link.port} ${link.to}`),
    }));
    // The taken ones last, so they are on top.
    links.sort((a, b) => Number(a.taken) - Number(b.taken));
    const labels = new Map(
      drawing.links
        .filter((link) => link.port !== "next")
        .map((link) => [`${link.from} ${link.port}`, link]),
    );
    return html`
      <div
        class=${classMap({ stage: true, traced: Boolean(this.run) })}
        @pointerdown=${this._down}
        @pointermove=${this._drag}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @click=${(event: MouseEvent) => this._click(event)}
      >
        <div class="world" style="transform: translate(${x}px, ${y}px) scale(${zoom})">
          <svg class="links" width=${drawing.width} height=${drawing.height} aria-hidden="true">
            <defs>
              ${["", "-taken", "-failed"].map(
                (kind) => svg`
                  <marker id="arrow${kind}" viewBox="0 0 10 10" refX="9" refY="5"
                    markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
                    <path class="arrow${kind}" d="M0 0 L10 5 L0 10 z"></path>
                  </marker>`,
              )}
            </defs>
            ${links.map(
              (link) => svg`
                <path class=${`link${link.taken ? " taken" : ""}${link.port === "on_error" ? " failed" : ""}`}
                  d=${link.path}
                  marker-end="url(#arrow${link.port === "on_error" ? "-failed" : link.taken ? "-taken" : ""})"></path>`,
            )}
          </svg>
          ${[...labels.values()].map(
            ({ label, port, from }) => html`
              <span class="label" style="left:${label.x}px;top:${label.y}px">
                ${this._text(linkText(this.flow.nodes[from]!, port))}
              </span>
            `,
          )}
          ${repeat(
            drawing.nodes,
            ([id]) => id,
            ([id, place]) => this._node(id, place),
          )}
        </div>
      </div>
      <div class="zoom card">
        ${(
          [
            ["zoom_in", mdiPlus, () => this._zoomMiddle(1.25)],
            ["zoom_out", mdiMinus, () => this._zoomMiddle(0.8)],
            ["zoom_fit", mdiFitToScreenOutline, () => this._fit(true)],
          ] as const
        ).map(
          ([key, path, action]) => html`
            <button class="round" title=${this._text(key)} aria-label=${this._text(key)} @click=${action}>
              ${icon(path)}
            </button>
          `,
        )}
      </div>
    `;
  }

  private _node(id: string, place: Point) {
    const node = this.flow.nodes[id];
    if (!node) return nothing;
    const run = this.run;
    const visits = run?.visits[id] ?? 0;
    const outcome = run ? lastStep(run, id)?.outcome : undefined;
    const line = run ? explainNode(this.hass, id, node, run) : describeNode(this.hass, node);
    return html`
      <button
        class=${classMap({
          node: true,
          card: true,
          [`type-${node.type}`]: true,
          [`is-${outcome}`]: Boolean(outcome),
          unreached: Boolean(run) && !visits,
          disabled: !node.enabled,
          selected: this.selected === id,
        })}
        style="left:${place.x}px;top:${place.y}px"
        aria-pressed=${this.selected === id ? "true" : "false"}
        title=${line}
        @click=${(event: MouseEvent) => this._click(event, id)}
        @focus=${() => this._focus(id)}
      >
        <span class="kind">${icon(nodeIcon(node), this._text(`type_${node.type}`))}</span>
        <span class="words">
          <span class="title">${nodeTitle(id, node)}</span>
          <span class="line">
            ${!run && !node.enabled ? this._text("disabled") : line}
          </span>
        </span>
        ${outcome
          ? html`
              <span class="badge outcome-${outcome}">
                ${icon(outcomeIcon[outcome])}
                ${visits > 1 ? html`<span class="count">${visits}×</span>` : nothing}
              </span>
            `
          : nothing}
      </button>
    `;
  }

  static override styles = [
    styles,
    css`
      :host {
        display: block;
        position: relative;
        overflow: hidden;
      }
      .stage {
        position: absolute;
        inset: 0;
        overflow: hidden;
        cursor: grab;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        background-color: var(--primary-background-color, #fafafa);
      }
      .stage:active {
        cursor: grabbing;
      }
      .world {
        position: absolute;
        transform-origin: 0 0;
      }
      .links {
        position: absolute;
        overflow: visible;
        pointer-events: none;
      }
      .link {
        fill: none;
        stroke: color-mix(in srgb, var(--quiet) 65%, transparent);
        stroke-width: 2;
      }
      .traced .link:not(.taken) {
        stroke-dasharray: 5 5;
        opacity: 0.7;
      }
      .link.taken {
        stroke: var(--ok);
        stroke-width: 3.5;
      }
      .link.failed {
        stroke: var(--bad);
      }
      .arrow-failed {
        fill: var(--bad);
      }
      .arrow {
        fill: var(--quiet);
      }
      .arrow-taken {
        fill: var(--ok);
      }
      .label {
        position: absolute;
        transform: translate(-10px, -50%);
        padding: 0 4px;
        white-space: nowrap;
        border-radius: 8px;
        background: var(--primary-background-color, #fafafa);
        color: var(--quiet);
        font-size: 12px;
        pointer-events: none;
      }
      .node {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 10px;
        width: ${NODE.width}px;
        height: ${NODE.height}px;
        padding: 8px 10px;
        text-align: left;
        cursor: pointer;
        --tint: var(--busy);
      }
      .type-trigger {
        --tint: var(--amber-color, #c77700);
      }
      .type-condition,
      .type-repeat {
        --tint: var(--purple-color, #926bc7);
      }
      .type-variables,
      .type-wait_for_all,
      .type-stop {
        --tint: var(--quiet);
      }
      .kind {
        display: grid;
        place-items: center;
        flex: none;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        color: var(--tint);
        background: color-mix(in srgb, var(--tint) 16%, transparent);
      }
      .words {
        flex: 1;
        min-width: 0;
      }
      .title {
        display: block;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-weight: 500;
      }
      .line {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        overflow-wrap: anywhere;
        color: var(--quiet);
        font-size: 12px;
        line-height: 1.35;
      }
      .badge {
        position: absolute;
        top: -11px;
        right: -8px;
        display: flex;
        align-items: center;
        gap: 2px;
        border-radius: 12px;
        background: var(--card);
      }
      .count {
        padding-right: 7px;
        font-size: 12px;
        font-weight: 500;
      }
      .is-done,
      .is-yes {
        border: 2px solid var(--ok);
      }
      .is-error {
        border: 2px solid var(--bad);
      }
      .is-running {
        border: 2px solid var(--busy);
        animation: busy 1.6s ease-in-out infinite;
      }
      .is-no,
      .is-skipped,
      .is-stopped,
      .is-cancelled {
        border: 2px solid var(--quiet);
      }
      .unreached,
      .disabled {
        border-style: dashed;
      }
      .unreached .kind,
      .disabled .kind {
        filter: grayscale(1);
        opacity: 0.6;
      }
      .unreached .title,
      .disabled .title {
        color: var(--quiet);
      }
      .node.selected {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--busy) 55%, transparent);
      }
      @keyframes busy {
        50% {
          box-shadow: 0 0 0 5px color-mix(in srgb, var(--busy) 25%, transparent);
        }
      }
      .zoom {
        position: absolute;
        right: 12px;
        bottom: 12px;
        display: flex;
        padding: 2px;
      }
    `,
  ];
}
