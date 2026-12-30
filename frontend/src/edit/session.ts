/**
 * Everything about editing one flow: from opening it, until it is saved or left.
 *
 * All changes are made in a draft, a copy that only this page has. Nothing goes to Home
 * Assistant before somebody saves. Every change keeps the draft before it, for undo.
 */

import { errorText } from "../format.ts";
import { kindOf } from "../nodes/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Flow, FlowConfig, FlowNodes, Hass, Settings } from "../types.ts";
import { debug } from "../ui/debug.ts";
import type { Places } from "./changes/common.ts";

export class EditSession {
  /** The flow as it is being edited, or nothing if nobody is. */
  draft?: Flow;
  error?: string;
  saving = false;
  /** True while the page asks if the changes may be thrown away. */
  leaving = false;
  /** True while the page asks if the flow may be deleted. */
  deleting = false;

  /** The flow as it was when editing began, to see what is different now. */
  private original?: Flow;
  /** The drafts before the present one, for undo. */
  private history: Flow[] = [];
  /** Drafts that were undone, for redo. */
  private undone: Flow[] = [];
  /**
   * What the last change was about, such as moving one node. Dragging makes many
   * changes in a row, and undo has to take them back in one go.
   */
  private subject?: string;
  /**
   * A code for the flow as it was in flows.yaml. It is sent along when saving. If the
   * flow has another code by then, somebody else changed it, and saving is refused.
   */
  private version = "";
  /**
   * The nodes that the panel had when editing began. When the panel gets other ones,
   * the flow was changed by somebody else.
   */
  private shown?: FlowNodes;
  /**
   * Saving worked, but the panel does not have the new flow yet. Editing stops when it
   * comes, or the old flow would be shown for a moment.
   */
  private saved = false;

  private readonly changed: () => void;

  /** `changed` is called when the page has to show something else. */
  constructor(changed: () => void) {
    this.changed = changed;
  }

  get canUndo(): boolean {
    return this.history.length > 0;
  }

  get canRedo(): boolean {
    return this.undone.length > 0;
  }

  /**
   * If something else changed than only places. Then the flow is loaded again after
   * saving, which stops its runs.
   */
  get rebuilt(): boolean {
    const [now, old] = [this.draft, this.original];
    return now?.nodes !== old?.nodes || now?.properties !== old?.properties;
  }

  get dirty(): boolean {
    return this.rebuilt || this.draft?.layout !== this.original?.layout;
  }

  /** If somebody else changed the flow in the meantime. Saving would undo that. */
  outdated(flow: Flow): boolean {
    return !this.saving && flow.nodes !== this.shown;
  }

  /** Start with an empty flow. */
  create(flow: Flow, alias: string, layout: Places | null): void {
    this.shown = flow.nodes;
    this.original = this.draft = {
      ...flow,
      alias,
      layout,
      properties: { alias },
    };
    this.changed();
  }

  /** Start with a flow that exists. `current` tells which one is on the page by then. */
  async open(
    hass: Hass,
    flow: Flow,
    layout: Flow["layout"],
    current: () => Flow
  ): Promise<void> {
    try {
      const { flow_id } = flow;
      const full = await hass.callWS<FlowConfig>({
        type: "flow/config",
        flow_id,
      });
      if (current().nodes !== flow.nodes) {
        debug("not editing, the flow changed in the meantime");
        return;
      }
      const nodes = Object.fromEntries(
        Object.entries(flow.nodes).map(([id, node]) => [
          id,
          { ...node, config: full.nodes[id]! },
        ])
      );
      this.version = full.version;
      this.shown = flow.nodes;
      const { properties } = full;
      this.original = this.draft = { ...flow, nodes, layout, properties };
    } catch (err) {
      debug("cannot edit", err);
      this.error = errorText(err, hass);
    }
    this.changed();
  }

  /** Stop editing. Or only if everything was saved, when the page gets a new flow. */
  close(onlyIfSaved = false): void {
    if (onlyIfSaved && !this.saved) return;
    this.draft =
      this.original =
      this.error =
      this.shown =
      this.subject =
        undefined;
    this.history = [];
    this.undone = [];
    this.saving = this.saved = this.leaving = this.deleting = false;
    this.changed();
  }

  /** Change the draft. Changes in a row about the same thing are undone together. */
  change(draft: Flow, subject?: string): void {
    if (!subject || subject !== this.subject) {
      this.history = [...this.history, this.draft!];
      debug(subject ?? "change", Object.keys(draft.nodes));
    }
    this.undone = [];
    this.subject = subject;
    this.error = undefined;
    this.draft = draft;
    this.changed();
  }

  /**
   * Fill in the places that the drawing chose. That belongs to the last change, so undo
   * takes both back together.
   */
  place(layout: Places): void {
    if (this.draft) this.draft = { ...this.draft, layout };
    this.changed();
  }

  undo(): void {
    this._swap(this.history, this.undone);
  }

  redo(): void {
    this._swap(this.undone, this.history);
  }

  /**
   * Undo or redo: take the last draft from one list, and keep the present one in the
   * other.
   */
  private _swap(from: Flow[], to: Flow[]): void {
    const draft = from.pop();
    if (!draft) return;
    to.push(this.draft!);
    this.draft = draft;
    this.subject = this.error = undefined;
    this.changed();
  }

  /** Ask or answer a question, or show what is not possible. */
  set(
    state: Partial<Pick<EditSession, "leaving" | "deleting" | "error">>
  ): void {
    Object.assign(this, state);
    this.changed();
  }

  /** Save the draft. Returns the id of a flow that is new. */
  async save(hass: Hass, places: Flow["layout"]): Promise<string | undefined> {
    const draft = this.draft!;
    if (draft.flow_id && !this.dirty) {
      debug("nothing to save");
      this.close();
      return undefined;
    }
    if (!Object.values(draft.nodes).some((node) => kindOf(node).starts)) {
      this.set({ error: text(hass.language, "new_flow_help") });
      return undefined;
    }
    const { flow_id } = draft;
    const change = this._change(places);
    this.leaving = false;
    return this._send(hass, "edit_failed", async () => {
      if (!flow_id) {
        return (
          await hass.callWS<{ flow_id: string }>({
            type: "flow/create",
            ...change,
          })
        ).flow_id;
      }
      await hass.callWS({
        type: "flow/save",
        flow_id,
        version: this.version,
        ...change,
      });
      this.saved = true;
      return undefined;
    });
  }

  /**
   * Return a flow as it is in flows.yaml, or as it will be there after saving. Throws an
   * error when that is not possible.
   */
  async yaml(
    hass: Hass,
    { flow_id }: Flow,
    places: Flow["layout"]
  ): Promise<string> {
    const change = this.draft && (this.dirty || !flow_id);
    const result = await hass.callWS<{ yaml: string }>({
      type: "flow/yaml",
      ...(flow_id && { flow_id }),
      ...(change && flow_id && { version: this.version }),
      ...(change && this._change(places)),
    });
    return result.yaml;
  }

  /** Delete the flow. Returns if that worked. */
  async remove(hass: Hass): Promise<boolean> {
    const { flow_id } = this.draft!;
    this.deleting = false;
    const done = await this._send(hass, "delete_failed", async () => {
      await hass.callWS({
        type: "flow/delete",
        flow_id,
        version: this.version,
      });
      return true;
    });
    return done ?? false;
  }

  /** Everything that is different now, for the integration. */
  private _change(places: Flow["layout"]) {
    return {
      nodes: this._changedNodes(),
      properties: this.draft!.properties,
      ...(places && { layout: places }),
    };
  }

  private _changedNodes() {
    const old = this.original!.nodes;
    return Object.fromEntries(
      Object.entries(this.draft!.nodes).map(([id, { links, config }]) => [
        id,
        // Only send settings that changed. The integration leaves the others alone in
        // flows.yaml, with the comments that somebody wrote there.
        config === old[id]?.config
          ? { links }
          : ({ links, settings: config } as Settings),
      ])
    );
  }

  private async _send<T>(
    hass: Hass,
    failed: TextKey,
    call: () => Promise<T>
  ): Promise<T | undefined> {
    this.saving = true;
    this.error = undefined;
    this.changed();
    try {
      return await call();
    } catch (err) {
      debug(failed, err);
      this.saving = false;
      this.error = text(hass.language, failed, { error: errorText(err, hass) });
      this.changed();
      return undefined;
    }
  }
}
