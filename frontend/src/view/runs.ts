/** The last runs of one flow, kept up to date, and which of them is shown. */

import type { Hass, Run } from "../types.ts";
import { debug } from "../ui/debug.ts";

/** Milliseconds between two looks at a flow that is running, to show how far it is. */
const POLL = 1000;

export class Runs {
  all: Run[] = [];
  /**
   * Which run is shown: always the newest (`latest`), nothing (`none`), or the one with
   * this id.
   */
  private choice = "latest";
  private flowId = "";
  private hass?: Hass;
  private timer?: ReturnType<typeof setTimeout>;
  private unsubscribe?: Promise<() => void>;
  private readonly changed: () => void;

  /** `changed` is called when the page has to show something else. */
  constructor(changed: () => void) {
    this.changed = changed;
  }

  get chosen(): Run | undefined {
    if (this.choice === "none") return undefined;
    if (this.choice === "latest") return this.all[0];
    return this.all.find((run) => run.run_id === this.choice);
  }

  get running(): boolean {
    return this.all.some((run) => !run.finished);
  }

  /** Show a run, or none when it was shown already. */
  choose(run: Run): void {
    const latest = run === this.all[0];
    this.choice = run === this.chosen ? "none" : latest ? "latest" : run.run_id;
    this.changed();
  }

  chooseLatest(): void {
    this.choice = "latest";
    this.changed();
  }

  /** Go to another flow. */
  show(flowId: string): void {
    this.flowId = flowId;
    this.all = [];
    this.chooseLatest();
  }

  start(hass: Hass): void {
    this.hass = hass;
    this.unsubscribe = hass.connection.subscribeMessage<{ flow_id: string }>(
      ({ flow_id }) => {
        if (flow_id === this.flowId) this._soon();
      },
      { type: "flow/subscribe" }
    );
  }

  stop(): void {
    clearTimeout(this.timer);
    void this.unsubscribe?.then((stop) => stop()).catch(() => undefined);
    this.unsubscribe = undefined;
  }

  async load(hass = this.hass!): Promise<void> {
    clearTimeout(this.timer);
    const flowId = this.flowId;
    if (!flowId) return;
    try {
      const runs = await hass.callWS<Run[]>({
        type: "flow/runs",
        flow_id: flowId,
      });
      // The answer took a while, and somebody opened another flow meanwhile.
      if (flowId !== this.flowId) return;
      this.all = runs;
      this.changed();
    } catch (err) {
      // Gone, or no connection. The panel tells that already.
      debug(`no runs of "${flowId}"`, err);
      return;
    }
    // The integration only tells when a run starts or ends, not when a node is done. So
    // keep looking while it runs.
    if (this.unsubscribe && this.running) this._soon(POLL);
  }

  /**
   * Load the runs in a moment. Several can start or end at once, and then loading once
   * is enough.
   */
  private _soon(delay = 100): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.load(), delay);
  }
}
