/** Start the flow, and choose one of the last runs. */

import { mdiPlay } from "@mdi/js";
import { html, LitElement, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { nodeTitle, runDuration } from "../explain.ts";
import { clock, errorText } from "../format.ts";
import { kindOf } from "../nodes/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Flow, Hass, Run } from "../types.ts";
import { icon, outcomeIcon } from "../ui/icons.ts";
import { asideStyles, buttonStyles, styles } from "../ui/styles.ts";

@customElement("flow-runs")
export class FlowRuns extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) flow!: Flow;
  @property({ attribute: false }) runs: Run[] = [];
  @property({ attribute: false }) chosen?: Run;
  /**
   * If a node is chosen. Then this is below what is about that node, with a title of its
   * own. If not, there is a hint that people can choose one.
   */
  @property({ type: Boolean }) picked = false;

  /** The trigger that Start uses, when the flow has several. */
  @state() private _start?: string;

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  private _tell(name: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("flow")) return;
    const same = changed.get("flow")?.flow_id === this.flow.flow_id;
    if (!same || !this.flow.nodes[this._start!]) this._start = undefined;
  }

  private get _starts(): string[] {
    return Object.keys(this.flow.nodes).filter(
      (id) => kindOf(this.flow.nodes[id]!).starts
    );
  }

  private _startChosen(event: Event): void {
    this._start = (event.target as HTMLSelectElement).value;
  }

  private _go(): void {
    this._tell("started");
    void this.hass.callService(
      "flow",
      "trigger",
      { node: this._start ?? this._starts[0] },
      { entity_id: this.flow.entity_id }
    );
  }

  protected override render() {
    const { flow } = this;
    const current = this.hass.states[flow.entity_id]?.state;
    const starts = this._starts;
    return html`
      <section class=${this.picked ? "next" : ""}>
        <div class="start">
          ${
            starts.length > 1
              ? html`
                  <select
                    aria-label=${this._text("start_from")}
                    @change=${this._startChosen}
                  >
                    ${starts.map(
                      (id) => html`
                        <option value=${id} ?selected=${id === this._start}>
                          ${nodeTitle(id, flow.nodes[id]!)}
                        </option>
                      `
                    )}
                  </select>
                `
              : nothing
          }
          <button
            class="main"
            ?disabled=${current === "unavailable"}
            @click=${this._go}
          >
            ${icon(mdiPlay)} ${this._text("start")}
          </button>
        </div>
        ${this.picked ? html`<h2>${this._text("runs")}</h2>` : nothing}
        ${
          this.runs.length
            ? html`
                <div class="runs">
                  ${this.runs.map((run) => this._runRow(run))}
                </div>
                <p class="hint">
                  ${this._text(this.picked ? "runs_help" : "pick_node")}
                </p>
              `
            : html`<p class="hint">${this._text("no_runs")}</p>`
        }
      </section>
    `;
  }

  private _runRow(run: Run) {
    const choose = () => this._tell("run-chosen", run);
    return html`
      <button
        class="run"
        aria-pressed=${run === this.chosen ? "true" : "false"}
        @click=${choose}
      >
        <span class="outcome-${run.outcome}"
          >${icon(outcomeIcon[run.outcome])}</span
        >
        <span class="when">${clock(this.hass, run.started, true)}</span>
        <span class="how">
          ${this._text(`run_${run.outcome}` as TextKey)}
          ${runDuration(this.hass, run) ? html`· ${runDuration(this.hass, run)}` : nothing}
        </span>
        ${run.error ? html`<span class="error">${errorText(run.error, this.hass)}</span>` : nothing}
      </button>
    `;
  }

  static override styles = [styles, buttonStyles, asideStyles];
}
