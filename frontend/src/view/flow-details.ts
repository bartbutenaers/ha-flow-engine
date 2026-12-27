/** What the chosen node is set to do, and what happened there. */

import { html, LitElement, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

import {
  describeNode,
  explainNode,
  explainStep,
  nodeTitle,
} from "../explain.ts";
import { clock } from "../format.ts";
import { kindOf } from "../nodes/index.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { FlowNode, Hass, Run } from "../types.ts";
import { asideStyles, buttonStyles, styles } from "../ui/styles.ts";
import { toYaml } from "../yaml.ts";

@customElement("flow-details")
export class FlowDetails extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) node!: FlowNode;
  @property({ attribute: false }) run?: Run;
  @property({ attribute: false }) nodeId = "";

  private _text(key: TextKey, values = {}): string {
    return text(this.hass.language, key, values);
  }

  protected override render() {
    const { nodeId: id, node, run } = this;
    const steps = run?.steps.filter((step) => step.node === id) ?? [];
    const visits = run?.visits[id] ?? 0;
    // Home Assistant puts every detail under a path, such as `conditions/0`. What is
    // about the node itself has an empty path.
    const details = Object.fromEntries(
      Object.entries(steps.at(-1)?.details ?? {}).map(([path, item]) => [
        path || id,
        item,
      ])
    );
    return html`
      <section class="card">
        <h2>${nodeTitle(id, node)}</h2>
        <p class="hint">
          ${this._text(kindOf(node).label)}${node.enabled ? "" : ` · ${this._text("disabled")}`}
          ${describeNode(this.hass, node) ? html`· ${describeNode(this.hass, node)}` : nothing}
        </p>
        ${run ? html`<p class="happened">${explainNode(this.hass, id, node, run)}</p>` : nothing}
        ${
          visits > 1
            ? html`
                <p class="hint">
                  ${this._text("times", { count: visits })}.
                  ${this._text("last_visits")}:
                </p>
                <ul>
                  ${steps
                    .slice(-5)
                    .reverse()
                    .map(
                      (step) => html`
                        <li>
                          ${clock(this.hass, step.started)} ·
                          ${explainStep(this.hass, node, step)}
                        </li>
                      `
                    )}
                </ul>
              `
            : nothing
        }
        <details>
          <summary>${this._text("more")}</summary>
          <h3>${this._text("settings")}</h3>
          <pre>${toYaml({ [id]: node.config })}</pre>
          ${
            Object.keys(details).length
              ? html`<h3>${this._text("measured")}</h3>
                  <pre>${toYaml(details)}</pre>`
              : nothing
          }
        </details>
      </section>
    `;
  }

  static override styles = [styles, buttonStyles, asideStyles];
}
