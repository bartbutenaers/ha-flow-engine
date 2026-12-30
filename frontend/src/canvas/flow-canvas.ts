/**
 * The drawing of a flow, to pan and zoom, with one run shown on it.
 *
 * What dragging does is in `gestures/`. While editing this only tells what the person
 * wants: `node-selected`, `nodes-moved`, `connected`, `disconnected` and `node-changed`.
 * The flow itself is changed by whoever shows this.
 */

import { mdiClose } from "@mdi/js";
import { html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";

import "../actions/flow-actions.ts";
import { explainNode, nodeTitle } from "../explain.ts";
import {
  draw,
  type Drawing,
  type Exit,
  type Frame,
  type Input,
  type Point,
} from "../layout/index.ts";
import { kindOf, portText } from "../nodes/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import { titleOf } from "../title.ts";
import type {
  Connection,
  Flow,
  FlowNode,
  Hass,
  Run,
  Settings,
} from "../types.ts";
import { debug } from "../ui/debug.ts";
import { icon } from "../ui/icons.ts";
import { recall, remember } from "../ui/remember.ts";
import { styles } from "../ui/styles.ts";
import { nameValue } from "../values/name.ts";
import type { Value, Values } from "../values/value.ts";
import type { CanvasContext } from "./actions/context.ts";
import { CANVAS_ACTIONS } from "./actions/index.ts";
import { dot, inputDot, removeButton, stillDot } from "./dot.ts";
import "./flow-value.ts";
import type { FlowValue } from "./flow-value.ts";
import {
  type Box,
  type Gesture,
  pointOf,
  type Stage,
} from "./gestures/gesture.ts";
import { GESTURES } from "./gestures/index.ts";
import { pan } from "./gestures/pan.ts";
import { pinch } from "./gestures/pinch.ts";
import { grip, halfway, line, loose } from "./lines.ts";
import { nodeCard } from "./node-card.ts";
import { OVERLAYS } from "./overlays/index.ts";
import type { OverlayContext } from "./overlays/overlay.ts";
import { pills } from "./pills.ts";
import { canvasStyles } from "./styles.ts";
import { centerOn, fit, NODE, toSee, type View, zoomAt } from "./viewport.ts";

/**
 * How many pixels a press may move and still be a click. No hand is completely still.
 */
const SLOP = 5;
/**
 * Height of the toolbar in `flow-view.ts`, with the space above it. It lies on top of
 * the drawing, so keep nodes out from behind it.
 */
const TOOLBAR = 56;
/** A drawing that takes more milliseconds than this gets a debug message. */
const SLOW = 50;
/**
 * Height of the buttons at the bottom, with the space below them. They are on top of
 * the drawing too.
 */
const BUTTONS = 60;

/** How a flow is drawn, unless the page wants something else. */
const drawOne: Draw = ({ nodes, layout }, narrow) =>
  draw(nodes, NODE, narrow, layout);

const boxOf = ({ from, to }: Box) => html`
  <div
    class="box"
    style="left:${Math.min(from.x, to.x)}px;top:${Math.min(from.y, to.y)}px;
    width:${Math.abs(from.x - to.x)}px;height:${Math.abs(from.y - to.y)}px"
  ></div>
`;

/** Makes the drawing of a flow. Called again every time that the flow changes. */
export type Draw = (flow: Flow, narrow: boolean) => Drawing;

@customElement("flow-canvas")
export class FlowCanvas extends LitElement implements Stage, CanvasContext {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property({ attribute: false }) run?: Run;
  /** For a page that shows several flows, see `flow-together.ts`. */
  @property({ attribute: false }) draw: Draw = drawOne;
  /** What to show at the top of the frame around a flow, such as its name. */
  @property({ attribute: false }) head?: (frame: Frame) => unknown;
  /** The ids of the chosen nodes. */
  @property({ attribute: false }) selected: string[] = [];
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ type: Boolean, reflect: true }) editing = false;

  // What a gesture is doing right now, see `gestures/gesture.ts`. It is kept here,
  // because the drawing has to show it.
  @state() from?: Exit;
  @state() pointer?: Point;
  @state() box?: Box;
  @state() view: View = { x: 0, y: 0, zoom: 1 };
  drawing: Drawing = draw({}, NODE);

  /** The names of the overlays that are shown, see `overlays/`. */
  @state() shown = recall("overlays");
  /** On until somebody switches it off, because it keeps nodes in line. */
  @state() snapping = recall("snap", ["on"]).length > 0;
  @state() private _size = { width: 0, height: 0 };

  /** The connection that somebody clicked. It shows a button to remove it. */
  @state() private _link?: Connection;
  /** The value of a node that somebody clicked, with its button. */
  @state() private _open?: { id: string; value: Value; anchor: HTMLElement };
  @query(".stage") private _stage!: HTMLElement;
  @query("flow-value") private _window?: FlowValue | null;
  @query(".remove") private _removeButton?: HTMLElement | null;

  private _pointers = new Map<number, Point>();
  private _pressed?: Point;
  private _dragging = false;
  private _gesture?: Gesture | undefined;
  /**
   * True until somebody moves or zooms. As long as it is, the drawing is made to fit
   * again when the size of the screen changes.
   */
  private _untouched = true;
  /** Somebody wants to see everything. That stays so when the drawing is fitted again. */
  private _whole = false;
  private _resize = new ResizeObserver(() => {
    const { width, height } = this._stage.getBoundingClientRect();
    this._size = { width, height };
    if (this._untouched) this._fit();
  });

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("editing") && !this.editing) {
      this.from = this.box = this._link = this._gesture = undefined;
      this._open = undefined;
    }
    if (!changed.has("flow") && !changed.has("narrow")) return;
    const old = changed.get("flow");
    const same = old?.flow_id === this.flow.flow_id && !changed.has("narrow");
    if (
      same &&
      old.nodes === this.flow.nodes &&
      old.layout === this.flow.layout
    ) {
      return;
    }
    if (!same) this._whole = false;
    const { origin } = this.drawing;
    const start = performance.now();
    this.drawing = this.draw(this.flow, this.narrow);
    const time = Math.round(performance.now() - start);
    // Moving a node draws everything again at every step, so slower than this feels
    // slow.
    if (time > SLOW) debug(`drawing took ${time} ms`, this.flow.flow_id);
    this._untouched = !same || !(this.narrow ? this.editing : this.flow.layout);
    if (
      this._untouched ||
      this.narrow ||
      changed.has("editing") ||
      !old?.layout
    ) {
      return;
    }
    // A node that is moved past the top or left edge makes the drawing larger there,
    // and that shifts everything. Shift the view back, or all nodes jump on the screen.
    const { x, y, zoom } = this.view;
    const now = this.drawing.origin;
    this.view = {
      x: x + (origin.x - now.x) * zoom,
      y: y + (origin.y - now.y) * zoom,
      zoom,
    };
  }

  /**
   * The places of all nodes, as they go in flows.yaml. The drawing itself is shifted,
   * so that it starts at zero. Take that off, or the nodes leave the grid.
   */
  get places(): Record<string, [number, number]> {
    const { nodes, origin } = this.drawing;
    return Object.fromEntries(
      [...nodes].map(([id, { x, y }]) => [
        id,
        [Math.round(x - origin.x), Math.round(y - origin.y)],
      ])
    );
  }

  protected override firstUpdated(): void {
    this._resize.observe(this._stage);
    // Not passive, because then we could not stop the page itself from scrolling.
    this._stage.addEventListener("wheel", this._wheel, { passive: false });
  }

  protected override updated(changed: PropertyValues<this>): void {
    if ((changed.has("flow") || changed.has("narrow")) && this._untouched) {
      this._fit();
    }
    this._window?.place();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Home Assistant takes the panel away when somebody goes to another page, and can
    // put the same one back later.
    if (this.hasUpdated) this._resize.observe(this._stage);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
  }

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  /**
   * Choose the zoom and position. With `_whole` every node is visible, however small.
   * Without it, the nodes stay large enough to read. Several flows begin with all of
   * them visible, to see what there is.
   */
  private _fit(): void {
    const all = this._whole || (Boolean(this.drawing.frames) && !this.narrow);
    const space = this._space;
    const drawing = this.drawing;
    // There is no size before the page is on the screen. This is called again after
    // that.
    if (!space.width || !space.height || !drawing.width) return;
    const first = Object.keys(this.flow.nodes).find((id) => this._starts(id));
    const start = (first && drawing.nodes.get(first)) || { x: 0, y: 0 };
    // Otherwise the last node ends up behind the buttons.
    const free = all ? { ...space, height: space.height - BUTTONS } : space;
    const view = fit(free, drawing, start, this.narrow, all);
    this.view = { ...view, y: view.y + space.top };
  }

  /** The part of the screen that is free. While editing the toolbar is on top of it. */
  private get _space() {
    const { width, height } = this._stage.getBoundingClientRect();
    const top = this.editing && !this.narrow ? TOOLBAR : 0;
    return { width, height: height - top, top };
  }

  fitAll(): void {
    this._whole = true;
    this._fit();
  }

  private _starts(id: string): boolean {
    const node = this.flow.nodes[id];
    return Boolean(node && kindOf(node).starts);
  }

  zoomAt(factor: number, point: Point): void {
    const box = this._stage.getBoundingClientRect();
    this._untouched = false;
    this.view = zoomAt(this.view, factor, {
      x: point.x - box.x,
      y: point.y - box.y,
    });
  }

  zoomMiddle(factor: number): void {
    const { x, y, width, height } = this._stage.getBoundingClientRect();
    this.zoomAt(factor, { x: x + width / 2, y: y + height / 2 });
  }

  private _wheel = (event: WheelEvent): void => {
    event.preventDefault();
    if (event.ctrlKey || event.metaKey) {
      this.zoomAt(Math.exp(-event.deltaY / 200), pointOf(event));
    } else this.pan(-event.deltaX, -event.deltaY);
  };

  pan(x: number, y: number): void {
    this._untouched = false;
    this.view = { ...this.view, x: this.view.x + x, y: this.view.y + y };
  }

  toggle(name: string): void {
    const others = this.shown.filter((other) => other !== name);
    this.shown = others.length < this.shown.length ? others : [...others, name];
    remember("overlays", this.shown);
  }

  toggleSnap(): void {
    this.snapping = !this.snapping;
    remember("snap", this.snapping ? ["on"] : []);
  }

  nodeAt(target: EventTarget | null): string | undefined {
    const node =
      target instanceof Element
        ? target.closest<HTMLElement>(".node, .pills, .input")
        : null;
    return node?.dataset["id"];
  }

  nodeUnder({ x, y }: Point): string | undefined {
    // The stage gets all events while dragging, so look for what is really there.
    return this.nodeAt((this.renderRoot as ShadowRoot).elementFromPoint(x, y));
  }

  inside({ x, y }: Point): Point {
    const box = this._stage.getBoundingClientRect();
    const { view } = this;
    return {
      x: (x - box.x - view.x) / view.zoom,
      y: (y - box.y - view.y) / view.zoom,
    };
  }

  connect(to: string | undefined): void {
    const exit = this.from;
    this.from = this.pointer = undefined;
    // A trigger can only start a flow. To itself is most likely a slip of the hand.
    if (!exit || !to || to === exit.from || this._starts(to)) return;
    this.tell("connected", { from: exit.from, port: exit.port, to });
  }

  tell(name: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }

  private _remove(): void {
    const link = this._link;
    this._link = undefined;
    if (link) this.tell("disconnected", link);
  }

  /**
   * Escape and Delete, for a connection that was clicked. For chosen nodes, the toolbar
   * has these keys.
   */
  private _key(event: KeyboardEvent): void {
    if (event.key === "Escape") this.from = this._link = undefined;
    if (!this._link || (event.key !== "Delete" && event.key !== "Backspace")) {
      return;
    }
    // Otherwise the toolbar removes the chosen nodes too.
    event.preventDefault();
    this._remove();
  }

  private _choose = (event: MouseEvent, link: Connection): void => {
    if (this._dragging || this.from) return;
    event.stopPropagation();
    this._link = link;
    // Give the button the focus, so that Enter and Delete work at once.
    void this.updateComplete.then(() =>
      this._removeButton?.focus({ preventScroll: true })
    );
  };

  private _down(event: PointerEvent): void {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    this._pointers.set(event.pointerId, pointOf(event));
    if (this._pointers.size > 1) {
      this._gesture?.stop?.();
      this.from = this.pointer = undefined;
      this._gesture = pinch(this);
      return;
    }
    this._pressed = pointOf(event);
    this._dragging = false;
    for (const start of GESTURES) {
      if ((this._gesture = start(this, event))) break;
    }
    if (this.from) this._link = undefined;
  }

  private _drag(event: PointerEvent): void {
    const old = this._pointers.get(event.pointerId);
    if (!old) return;
    const point = pointOf(event);
    if (!this._dragging && this._pressed) {
      if (
        Math.hypot(point.x - this._pressed.x, point.y - this._pressed.y) < SLOP
      ) {
        return;
      }
      this._dragging = true;
      // From now on we also get the pointer when it leaves the drawing.
      this._stage.setPointerCapture(event.pointerId);
    }
    this._pointers.set(event.pointerId, point);
    const other = [...this._pointers].find(
      ([id]) => id !== event.pointerId
    )?.[1];
    this._gesture?.move(point, old, other);
  }

  private _up(event: PointerEvent): void {
    if (!this._pointers.delete(event.pointerId)) return;
    // The browser can also break off a drag, such as when a phone call comes in. Then
    // there is no place where somebody let go.
    this._gesture?.end?.(
      event.type === "pointerup" ? pointOf(event) : undefined
    );
    // The finger that is left after zooming moves the drawing.
    this._gesture = this._pointers.size ? pan(this, event) : undefined;
  }

  private _clickEmpty(event: MouseEvent): void {
    this._click(event);
  }

  private _stopConnecting(): void {
    this.from = undefined;
  }

  private _click(event: MouseEvent, id?: string): void {
    event.stopPropagation();
    // The browser also gives a click at the end of a drag. That must not choose a node.
    if (this._dragging) {
      this._dragging = false;
      return;
    }
    this._link = undefined;
    if (this.from) {
      this.connect(id);
      return;
    }
    // With one of these keys, a node is added to the others or taken out.
    if (
      id &&
      this.editing &&
      (event.shiftKey || event.ctrlKey || event.metaKey)
    ) {
      const others = this.selected.filter((other) => other !== id);
      const added = others.length === this.selected.length;
      this.tell("node-selected", added ? [...others, id] : others);
      return;
    }
    this.tell("node-selected", id ? [id] : []);
  }

  /** Bring a node into view, for the keyboard and for a new node. */
  show(id: string): void {
    const place = this.drawing.nodes.get(id);
    if (!place || this._pointers.size) return;
    const space = this._space;
    const { x, y } = toSee(
      { ...this.view, y: this.view.y - space.top },
      place,
      space
    );
    if (x || y) this.pan(x, y);
  }

  protected override render() {
    const { x, y, zoom } = this.view;
    const drawing = this.drawing;
    const taken = new Set(this.run?.links.map((link) => link.join(" ")));
    const links = drawing.links.map((link) => ({
      ...link,
      taken: taken.has(`${link.from} ${link.port} ${link.to}`),
    }));
    // Draw the connections that the run followed last, so that they are on top.
    links.sort((a, b) => Number(a.taken) - Number(b.taken));
    const used = new Set(
      drawing.links.map((link) => `${link.from} ${link.port}`)
    );
    const labels = drawing.exits.filter(
      ({ from, port }) =>
        port !== "next" && (used.has(`${from} ${port}`) || port !== "on_error")
    );
    const isChosen = (link: Connection) =>
      link.from === this._link?.from &&
      link.port === this._link.port &&
      link.to === this._link.to;
    const chosen = links.find(isChosen);
    const middle = chosen && halfway(chosen.path);
    return html`
      <div
        class=${classMap({ stage: true, traced: Boolean(this.run), connecting: Boolean(this.from) })}
        @pointerdown=${this._down}
        @pointermove=${this._drag}
        @pointerup=${this._up}
        @pointercancel=${this._up}
        @click=${this._clickEmpty}
        @keydown=${this._key}
      >
        ${this._overlays(true)}
        <div
          class="world"
          style="transform: translate(${x}px, ${y}px) scale(${zoom})"
        >
          ${drawing.frames?.map((frame) => this._frame(frame))}
          <svg
            class="links"
            width=${drawing.width}
            height=${drawing.height}
            aria-hidden="true"
          >
            ${links.map((link) => line(link, link === chosen))}
            ${this.editing ? links.map((link) => grip(link, this._choose)) : nothing}
            ${loose(this.from, this.pointer, this.narrow)}
          </svg>
          ${labels.map(
            ({ label, port, from }) => html`
              <span class="label" style="left:${label.x}px;top:${label.y}px">
                ${this._text(portText(this.flow.nodes[from]!, port))}
              </span>
            `
          )}
          ${repeat(
            drawing.nodes,
            ([id]) => id,
            ([id, place]) => this._node(id, place)
          )}
          ${drawing.exits.map((exit) => this._dot(exit))}
          ${drawing.inputs.map((input) => this._input(input))}
          ${
            chosen && middle
              ? removeButton(
                  middle,
                  this._text("disconnect", { name: this._name(chosen.to) }),
                  () => this._remove()
                )
              : nothing
          }
          ${this.box ? boxOf(this.box) : nothing}
        </div>
      </div>
      ${
        this.editing && !drawing.nodes.size
          ? html`<div class="hint words card" role="status">
              ${this._text("new_flow_help")}
            </div>`
          : nothing
      }
      ${
        this.from
          ? html`
              <div class="hint card" role="status">
                ${this._text("connect_to", { name: this._name(this.from.from) })}
                <button
                  class="round"
                  title=${this._text("cancel")}
                  aria-label=${this._text("cancel")}
                  @click=${this._stopConnecting}
                >
                  ${icon(mdiClose)}
                </button>
              </div>
            `
          : nothing
      }
      ${this._overlays(false)} ${this._openValue()}
      <flow-actions
        class="zoom card"
        .language=${this.hass.language}
        .groups=${CANVAS_ACTIONS}
        .context=${this}
      ></flow-actions>
    `;
  }

  private _valuesOf(node: FlowNode): Values {
    return kindOf(node).values?.(this.hass, node.config) ?? { values: [] };
  }

  /** What is under the name of a node, the same for looking and editing. */
  private _pills(id: string, node: FlowNode, place: Point) {
    const { run, hass } = this;
    const { lead = titleOf(hass, node), values } = this._valuesOf(node);
    const does = node.enabled ? lead : `${this._text("disabled")} · ${lead}`;
    const editable = this.editing && !this.narrow;
    return pills({
      id,
      place,
      lead: run ? explainNode(hass, id, node, run) : does,
      values,
      faint: !node.enabled || Boolean(run && !run.visits[id]),
      // Not on a phone: too small for a finger.
      edit: editable ? this._editable(id, node) : undefined,
    });
  }

  private _editable(id: string, node: FlowNode) {
    const title = nameValue(this.hass, id, node);
    const click = (event: MouseEvent, value: Value) => {
      // With these keys, or at the end of a drag, the click is for the node.
      if (this._dragging || event.shiftKey || event.ctrlKey || event.metaKey) {
        this._click(event, id);
        return;
      }
      event.stopPropagation();
      this._link = undefined;
      // The settings of the node are often what somebody wants after its name.
      if (value.name === title.name) this.tell("node-selected", [id]);
      this._open = { id, value, anchor: event.currentTarget as HTMLElement };
    };
    const open = this._open?.id === id ? this._open.value.name : undefined;
    return { title, open, click };
  }

  /** The small window for the value that was clicked. */
  private _openValue() {
    if (!this._open) return nothing;
    const { id, value, anchor } = this._open;
    // A value that was made empty can be gone from the node. Keep the window, because
    // somebody may be typing a new one.
    const node = this.flow.nodes[id];
    const all = node
      ? [nameValue(this.hass, id, node), ...this._valuesOf(node).values]
      : [];
    const now = all.find(({ name }) => name === value.name) ?? value;
    const changed = ({ detail }: CustomEvent<Settings>) =>
      this.tell("node-changed", { id, config: detail });
    const closed = () => {
      if (this._open?.anchor === anchor) this._open = undefined;
    };
    return keyed(
      anchor,
      html`
        <flow-value
          .hass=${this.hass}
          .value=${now}
          .anchor=${anchor}
          @changed=${changed}
          @closed=${closed}
        ></flow-value>
      `
    );
  }

  private _overlays(behind: boolean) {
    return OVERLAYS.filter(
      (overlay) =>
        this.shown.includes(overlay.name) &&
        Boolean(overlay.behind) === behind &&
        !(overlay.wide && this.narrow)
    ).map((overlay) => overlay.render(this._overlayContext));
  }

  private get _overlayContext(): OverlayContext {
    const { hass, flow, run, selected, narrow, drawing, view } = this;
    return {
      hass,
      flow,
      run,
      selected,
      narrow,
      drawing,
      view,
      size: this._size,
      centerOn: (point) => {
        this._untouched = false;
        this.view = centerOn(this.view, point, this._size);
      },
    };
  }

  private _name(id: string): string {
    return nodeTitle(id, this.flow.nodes[id]!);
  }

  private _dot(exit: Exit) {
    const { from, port, at } = exit;
    if (!this.editing) return stillDot(at, port === "on_error");
    const label = this._text("connect", {
      name: this._name(from),
      port: this._text(portText(this.flow.nodes[from]!, port)),
    });
    const active = this.from?.from === from && this.from.port === port;
    return dot(exit, label, active, () => {
      this._dragging = false;
      // Start a connection without dragging: the next node that is clicked is the
      // target. So it also works with only a keyboard.
      this.from = exit;
    });
  }

  private _input(input: Input) {
    if (!this.editing) return stillDot(input.at);
    const click = (event: MouseEvent) => this._click(event, input.to);
    return inputDot(input, this.from?.from === input.to, click);
  }

  private _frame(frame: Frame) {
    const { x, y, width, height } = frame;
    return html`
      <section
        class="frame"
        data-id=${frame.id}
        style="left:${x}px;top:${y}px;width:${width}px;height:${height}px"
      >
        ${this.head?.(frame)}
      </section>
    `;
  }

  private _node(id: string, place: Point) {
    const node = this.flow.nodes[id];
    if (!node) return nothing;
    const card = nodeCard(this.hass, {
      id,
      node,
      place,
      run: this.run,
      selected: this.selected.includes(id),
      refused:
        Boolean(this.from) && (this._starts(id) || this.from?.from === id),
      click: (event) => this._click(event, id),
      focus: () => this.show(id),
    });
    return html`${card}${this._pills(id, node, place)}`;
  }

  static override styles = [styles, canvasStyles];
}
