/**
 * The drawing of a flow, to pan and zoom, with one run shown on it.
 *
 * While editing it only tells what the person wants: `node-moved`, `node-removed`,
 * `connected` and `disconnected`. The flow itself is changed by whoever shows this.
 */

import { mdiClose, mdiFitToScreenOutline, mdiMinus, mdiPlus } from "@mdi/js";
import { html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { repeat } from "lit/directives/repeat.js";

import { nodeTitle } from "../explain.ts";
import { draw, type Drawing, type Exit, type Point } from "../layout/index.ts";
import { kindOf, portText } from "../nodes/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Connection, Flow, Hass, Run } from "../types.ts";
import { icon } from "../ui/icons.ts";
import { styles } from "../ui/styles.ts";
import { arrows, grip, halfway, line, loose } from "./lines.ts";
import { nodeCard } from "./node-card.ts";
import { canvasStyles } from "./styles.ts";
import { fit, NODE, toSee, type View, zoomAt } from "./viewport.ts";

/** Movement in pixels before a press on a node becomes a drag. */
const SLOP = 5;
/** Moved nodes snap to this, so they are easy to line up. */
const GRID = 10;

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
  @state() private _view: View = { x: 0, y: 0, zoom: 1 };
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

  /** Show the drawing, and all of it if asked. */
  private _fit(all = false): void {
    const space = this._stage.getBoundingClientRect();
    const drawing = this._drawing;
    // Not on the screen yet.
    if (!space.width || !space.height || !drawing.width) return;
    const first = Object.keys(this.flow.nodes).find((id) => this._starts(id));
    const start = (first && drawing.nodes.get(first)) || { x: 0, y: 0 };
    this._view = fit(space, drawing, start, this.narrow, all);
  }

  private _starts(id: string): boolean {
    const node = this.flow.nodes[id];
    return Boolean(node && kindOf(node).starts);
  }

  private _zoomAt(factor: number, x: number, y: number): void {
    this._untouched = false;
    this._view = zoomAt(this._view, factor, { x, y });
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
    if (!exit || !to || to === exit.from || this._starts(to)) return;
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

  private _choose = (event: MouseEvent, link: Connection): void => {
    if (this._dragging || this._from) return;
    event.stopPropagation();
    this._link = link;
    // Then Enter and Delete work at once.
    void this.updateComplete.then(() =>
      this.renderRoot.querySelector<HTMLElement>(".remove")?.focus({ preventScroll: true }),
    );
  };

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
    const { x, y } = toSee(this._view, place, this._stage.getBoundingClientRect());
    if (x || y) this._move(x, y);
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
            ${arrows} ${links.map((link) => line(link, link === chosen))}
            ${this.editing ? links.map((link) => grip(link, this._choose)) : nothing}
            ${loose(this._from?.at, this._pointer)}
          </svg>
          ${labels.map(
            ({ label, port, from }) => html`
              <span class="label" style="left:${label.x}px;top:${label.y}px">
                ${this._text(portText(this.flow.nodes[from]!, port))}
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
      port: this._text(portText(this.flow.nodes[from]!, port)),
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
    return nodeCard(this.hass, {
      id,
      node,
      place,
      run: this.run,
      selected: this.selected === id,
      refused: Boolean(this._from) && (this._starts(id) || this._from?.from === id),
      click: (event) => this._click(event, id),
      focus: () => this.show(id),
    });
  }

  static override styles = [styles, canvasStyles];
}
