/**
 * The drawing of a flow, to pan and zoom, with one run shown on it.
 *
 * While editing it only tells what the person wants: `node-moved`, `node-removed`,
 * `connected` and `disconnected`. The flow itself is changed by whoever shows this.
 */

import { mdiClose, mdiFitToScreenOutline, mdiMinus, mdiPlus } from "@mdi/js";
import { css, html, LitElement, nothing, type PropertyValues, svg } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { repeat } from "lit/directives/repeat.js";

import { describeNode, explainNode, lastStep, nodeTitle } from "./explain.ts";
import { draw, type Drawing, type Exit, type Point } from "./layout.ts";
import { text, type TextKey } from "./strings.ts";
import type { Connection, Flow, FlowNode, Hass, Port, Run } from "./types.ts";
import { icon, nodeIcon, outcomeIcon, styles } from "./ui.ts";

const NODE = { width: 230, height: 84 };
const MARGIN = 24;
const MIN_ZOOM = 0.2;
const MAX_ZOOM = 2;
/** Movement in pixels before a press on a node becomes a drag. */
const SLOP = 5;
/** Moved nodes snap to this, so they are easy to line up. */
const GRID = 10;

/** The word next to a connection. */
export function linkText(node: FlowNode, port: Port): TextKey {
  if (port === "next") return "port_next";
  if (port === "on_error") return "error";
  if (node.type === "repeat") return port === "then" ? "again" : "finished";
  if (node.type === "condition") return port === "then" ? "yes" : "no";
  return "late";
}

/** The middle of a line, for the button that removes it. */
function halfway(d: string): Point {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return path.getPointAtLength(path.getTotalLength() / 2);
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

@customElement("flow-canvas")
export class FlowCanvas extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property({ attribute: false }) run?: Run;
  @property() selected?: string;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ type: Boolean, reflect: true }) editing = false;

  /** The dot that is being connected, and where the pointer is. */
  @state() private _from?: Exit;
  @state() private _pointer?: Point;
  /** Dragging from the dot, instead of having clicked on it. */
  private _pulling = false;
  /** The chosen line. */
  @state() private _link?: Connection;
  @state() private _view = { x: 0, y: 0, zoom: 1 };
  @query(".stage") private _stage!: HTMLElement;

  private _drawing: Drawing = draw({}, NODE);
  private _pointers = new Map<number, Point>();
  private _pressed?: Point;
  private _dragging = false;
  /** The node that is being moved: where it was in the flow, and the pointer. */
  private _moving?: { id: string; place: Point; pointer: Point };
  /** Follow the size of the screen until the person moves the drawing. */
  private _untouched = true;
  private _resize = new ResizeObserver(() => this._untouched && this._fit());

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("editing") && !this.editing) {
      this._from = this._link = this._moving = undefined;
    }
    if (!changed.has("flow") && !changed.has("narrow")) return;
    const old = changed.get("flow");
    const same = old?.flow_id === this.flow.flow_id && !changed.has("narrow");
    if (same && old.nodes === this.flow.nodes && old.layout === this.flow.layout) return;
    const { origin } = this._drawing;
    this._drawing = draw(this.flow.nodes, NODE, this.narrow, this.flow.layout);
    this._untouched = !same || !(this.narrow ? this.editing : this.flow.layout);
    if (this._untouched || this.narrow || changed.has("editing") || !old?.layout) return;
    // What the person sees stays where it is, also when the drawing grows.
    const { x, y, zoom } = this._view;
    const now = this._drawing.origin;
    this._view = { x: x + (origin.x - now.x) * zoom, y: y + (origin.y - now.y) * zoom, zoom };
  }

  /** Where the nodes are now, to save. */
  get places(): Record<string, [number, number]> {
    return Object.fromEntries(
      [...this._drawing.nodes].map(([id, { x, y }]) => [id, [Math.round(x), Math.round(y)]]),
    );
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
    // Home Assistant can take the panel away and put it back.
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
    // Not on the screen yet.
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
      const id = this._idAt(event.target);
      const place = id && this._drawing.nodes.get(id);
      if (this.editing && !this.narrow && !this._from && id && place) {
        const { origin } = this._drawing;
        this._moving = {
          id,
          place: { x: place.x - origin.x, y: place.y - origin.y },
          pointer: point,
        };
      }
    } else {
      // A second finger means zooming.
      this._moving = this._from = this._pointer = undefined;
      this._pulling = false;
    }
  }

  private _idAt(target: EventTarget | null | undefined): string | undefined {
    const node = target instanceof Element ? target.closest<HTMLElement>(".node") : null;
    return node?.dataset["id"];
  }

  /** The place of the pointer in the drawing. */
  private _inside({ x, y }: Point): Point {
    const box = this._stage.getBoundingClientRect();
    const view = this._view;
    return { x: (x - box.x - view.x) / view.zoom, y: (y - box.y - view.y) / view.zoom };
  }

  /** Pressed a dot. The rest is up to `_drag` and `_up`, or to a click on a node. */
  private _pull(event: PointerEvent, exit: Exit): void {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    this._from = exit;
    this._pulling = true;
    this._pointer = undefined;
    this._link = undefined;
  }

  private _connect(to: string | undefined): void {
    const exit = this._from;
    this._from = this._pointer = undefined;
    // A trigger can only start a flow. To itself is most likely a slip of the hand.
    if (!exit || !to || to === exit.from || this.flow.nodes[to]?.type === "trigger") return;
    this._tell("connected", { from: exit.from, port: exit.port, to });
  }

  private _tell(name: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }

  private _remove(): void {
    const link = this._link;
    this._link = undefined;
    if (link) this._tell("disconnected", link);
  }

  private _key(event: KeyboardEvent): void {
    if (event.key === "Escape") this._from = this._link = undefined;
    if (!this.editing || (event.key !== "Delete" && event.key !== "Backspace")) return;
    if (this._link) this._remove();
    else if (this.selected) this._tell("node-removed", this.selected);
  }

  private _choose(event: MouseEvent, link: Connection): void {
    if (this._dragging || this._from) return;
    event.stopPropagation();
    this._link = link;
    // Then Enter and Delete work at once.
    void this.updateComplete.then(() =>
      this.renderRoot.querySelector<HTMLElement>(".remove")?.focus({ preventScroll: true }),
    );
  }

  private _drag(event: PointerEvent): void {
    const old = this._pointers.get(event.pointerId);
    if (!old) return;
    const point = { x: event.clientX, y: event.clientY };
    if (!this._dragging && this._pressed) {
      if (Math.hypot(point.x - this._pressed.x, point.y - this._pressed.y) < SLOP) return;
      this._dragging = true;
      // Keep following it outside of the drawing.
      this._stage.setPointerCapture(event.pointerId);
    }
    const others = [...this._pointers].filter(([id]) => id !== event.pointerId);
    this._pointers.set(event.pointerId, point);
    const other = others[0]?.[1];
    if (!other && this._pulling) {
      this._pointer = this._inside(point);
      return;
    }
    if (!other && this._moving) {
      const { id, place, pointer } = this._moving;
      const { origin } = this._drawing;
      const to = (at: number, by: number) => Math.round((at + by / this._view.zoom) / GRID) * GRID;
      const x = to(place.x, point.x - pointer.x);
      const y = to(place.y, point.y - pointer.y);
      const now = this._drawing.nodes.get(id)!;
      if (now.x - origin.x !== x || now.y - origin.y !== y) this._tell("node-moved", { id, x, y });
      return;
    }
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
    this._moving = undefined;
    const pulled = this._pulling && this._pointer;
    this._pulling = false;
    if (!pulled) return;
    // The stage has the pointer, so look for what is under it.
    const root = this.renderRoot as ShadowRoot;
    this._connect(
      // When the browser breaks it off, nobody chose a node.
      event.type === "pointerup"
        ? this._idAt(root.elementFromPoint(event.clientX, event.clientY))
        : undefined,
    );
  }

  private _click(event: MouseEvent, id?: string): void {
    event.stopPropagation();
    // The end of a drag is not a choice.
    if (this._dragging) {
      this._dragging = false;
      return;
    }
    this._link = undefined;
    if (this._from) {
      this._connect(id);
      return;
    }
    this._tell("node-selected", id);
  }

  /** Bring a node into view, for the keyboard and for a new node. */
  show(id: string): void {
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
    const used = new Set(drawing.links.map((link) => `${link.from} ${link.port}`));
    const labels = drawing.exits.filter(
      ({ from, port }) =>
        port !== "next" &&
        (used.has(`${from} ${port}`) || (this.editing && port !== "on_error")),
    );
    const isChosen = (link: Connection) =>
      link.from === this._link?.from && link.port === this._link.port && link.to === this._link.to;
    const chosen = links.find(isChosen);
    const middle = chosen && halfway(chosen.path);
    return html`
      <div
        class=${classMap({ stage: true, traced: Boolean(this.run), connecting: Boolean(this._from) })}
        @pointerdown=${this._down}
        @pointermove=${this._drag}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @click=${(event: MouseEvent) => this._click(event)}
        @keydown=${this._key}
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
                <path class=${`link${link.taken ? " taken" : ""}${link.port === "on_error" ? " failed" : ""}${link === chosen ? " chosen" : ""}`}
                  d=${link.path}
                  marker-end="url(#arrow${link.port === "on_error" ? "-failed" : link.taken ? "-taken" : ""})"></path>`,
            )}
            ${this.editing
              ? links.map(
                  ({ from, port, to, path }) => svg`
                    <path class="grip" d=${path}
                      @click=${(event: MouseEvent) => this._choose(event, { from, port, to })}></path>`,
                )
              : nothing}
            ${this._from && this._pointer
              ? svg`<path class="link chosen"
                  d="M ${this._from.at.x} ${this._from.at.y} L ${this._pointer.x} ${this._pointer.y}"></path>`
              : nothing}
          </svg>
          ${labels.map(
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
          ${this.editing ? drawing.exits.map((exit) => this._dot(exit)) : nothing}
          ${chosen && middle
            ? html`
                <button class="remove round card" style="left:${middle.x}px;top:${middle.y}px"
                  title=${this._text("disconnect", { name: this._name(chosen.to) })}
                  aria-label=${this._text("disconnect", { name: this._name(chosen.to) })}
                  @click=${(event: Event) => {
                    event.stopPropagation();
                    this._remove();
                  }}>
                  ${icon(mdiClose)}
                </button>
              `
            : nothing}
        </div>
      </div>
      ${this.editing && !drawing.nodes.size
        ? html`<div class="hint words card" role="status">${this._text("new_flow_help")}</div>`
        : nothing}
      ${this._from
        ? html`
            <div class="hint card" role="status">
              ${this._text("connect_to", { name: this._name(this._from.from) })}
              <button class="round" title=${this._text("cancel")} aria-label=${this._text("cancel")}
                @click=${() => (this._from = undefined)}>
                ${icon(mdiClose)}
              </button>
            </div>
          `
        : nothing}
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

  private _name(id: string): string {
    return nodeTitle(id, this.flow.nodes[id]!);
  }

  private _dot(exit: Exit) {
    const { from, port, at } = exit;
    const label = this._text("connect", {
      name: this._name(from),
      port: this._text(linkText(this.flow.nodes[from]!, port)),
    });
    return html`
      <button
        class=${classMap({
          dot: true,
          failed: port === "on_error",
          active: this._from?.from === from && this._from.port === port,
        })}
        style="left:${at.x}px;top:${at.y}px"
        title=${label}
        aria-label=${label}
        @pointerdown=${(event: PointerEvent) => this._pull(event, exit)}
        @click=${(event: MouseEvent) => {
          event.stopPropagation();
          this._dragging = false;
          // Also from the keyboard, without a pointer.
          this._from = exit;
        }}
      ></button>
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
          refused: Boolean(this._from) && (node.type === "trigger" || this._from?.from === id),
        })}
        data-id=${id}
        style="left:${place.x}px;top:${place.y}px"
        aria-pressed=${this.selected === id ? "true" : "false"}
        title=${line}
        @click=${(event: MouseEvent) => this._click(event, id)}
        @focus=${() => this.show(id)}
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
      :host([editing]:not([narrow])) .node {
        cursor: move;
      }
      .connecting .node:not(.refused) {
        cursor: pointer;
        border-color: var(--busy);
      }
      .connecting .refused {
        opacity: 0.5;
      }
      .grip {
        fill: none;
        stroke: transparent;
        stroke-width: 22;
        pointer-events: stroke;
        cursor: pointer;
      }
      .link.chosen {
        stroke: var(--busy);
        stroke-width: 4;
      }
      .dot {
        position: absolute;
        width: 16px;
        height: 16px;
        margin: -8px;
        padding: 0;
        border: 2px solid var(--quiet);
        border-radius: 50%;
        background: var(--card);
        cursor: crosshair;
      }
      /* Easier to hit than it looks. */
      .dot::before {
        content: "";
        position: absolute;
        inset: -8px;
        border-radius: 50%;
      }
      :host([narrow]) .dot::before {
        inset: -14px;
      }
      .dot.failed {
        border-color: var(--bad);
      }
      .dot:hover,
      .dot.active {
        border-color: var(--busy);
        background: var(--busy);
      }
      .remove {
        position: absolute;
        width: 36px;
        height: 36px;
        margin: -18px;
        color: var(--bad);
        background: var(--card);
      }
      .remove:hover {
        background: color-mix(in srgb, var(--bad) 15%, var(--card));
      }
      .hint {
        position: absolute;
        top: 12px;
        left: 50%;
        display: flex;
        align-items: center;
        gap: 4px;
        width: max-content;
        max-width: calc(100% - 24px);
        min-height: 40px;
        padding: 0 0 0 16px;
        transform: translateX(-50%);
      }
      .hint.words {
        padding: 8px 16px;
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
