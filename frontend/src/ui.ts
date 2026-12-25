/** Small shared parts. Colors come from the theme of Home Assistant. */

import {
  mdiAlertCircle,
  mdiCallMerge,
  mdiCheckCircle,
  mdiClockOutline,
  mdiCloseCircle,
  mdiFlash,
  mdiHelp,
  mdiMinusCircle,
  mdiPlay,
  mdiProgressClock,
  mdiRepeat,
  mdiStop,
  mdiStopCircle,
  mdiTimerSand,
  mdiVariable,
} from "@mdi/js";
import { css, html, svg, type TemplateResult } from "lit";

import type { FlowNode, Outcome } from "./types.ts";

export const icon = (path: string, label?: string): TemplateResult => html`
  <svg class="icon" viewBox="0 0 24 24" role=${label ? "img" : "presentation"} aria-label=${label ?? ""}>
    ${svg`<path d=${path}></path>`}
  </svg>
`;

export function nodeIcon(node: FlowNode): string {
  switch (node.type) {
    case "trigger":
      return mdiFlash;
    case "condition":
      return mdiHelp;
    case "repeat":
      return mdiRepeat;
    case "variables":
      return mdiVariable;
    case "wait_for_all":
      return mdiCallMerge;
    case "stop":
      return mdiStop;
    default:
      return "delay" in node.config ||
        "wait_for_trigger" in node.config ||
        "wait_template" in node.config
        ? mdiTimerSand
        : mdiPlay;
  }
}

export const outcomeIcon: Record<Outcome, string> = {
  not_started: mdiMinusCircle,
  queued: mdiClockOutline,
  running: mdiProgressClock,
  done: mdiCheckCircle,
  yes: mdiCheckCircle,
  no: mdiCloseCircle,
  skipped: mdiMinusCircle,
  stopped: mdiStopCircle,
  cancelled: mdiMinusCircle,
  error: mdiAlertCircle,
};

/** Tell the shell of Home Assistant to go to another page. */
export function navigate(path: string, replace = false): void {
  history[replace ? "replaceState" : "pushState"](null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace } }));
}

export const styles = css`
  :host {
    --ok: var(--success-color, #43a047);
    --bad: var(--error-color, #db4437);
    --busy: var(--primary-color, #03a9f4);
    --quiet: var(--secondary-text-color, #727272);
    --line: var(--divider-color, #e0e0e0);
    --card: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color, #212121);
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    font-size: 14px;
    line-height: 1.45;
  }
  * {
    box-sizing: border-box;
  }
  .icon {
    width: 24px;
    height: 24px;
    flex: none;
    fill: currentColor;
  }
  button,
  select {
    font: inherit;
    color: inherit;
  }
  button {
    cursor: pointer;
  }
  button:focus-visible,
  select:focus-visible,
  summary:focus-visible,
  a:focus-visible,
  input:focus-visible + .track {
    outline: 2px solid var(--busy);
    outline-offset: 2px;
  }
  .round {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: none;
  }
  .round:hover {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }
  .card {
    background: var(--card);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--line));
    border-radius: var(--ha-card-border-radius, 12px);
  }
  .switch {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    cursor: pointer;
  }
  .switch input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
  .track {
    position: relative;
    width: 44px;
    height: 24px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--quiet) 45%, transparent);
    transition: background 0.15s;
  }
  .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.15s;
  }
  input:checked + .track {
    background: var(--busy);
  }
  input:checked + .track::after {
    transform: translateX(20px);
  }
  input:disabled + .track {
    opacity: 0.4;
  }
  .outcome-done,
  .outcome-yes {
    color: var(--ok);
  }
  .outcome-error {
    color: var(--bad);
  }
  .outcome-running,
  .outcome-queued {
    color: var(--busy);
  }
  .outcome-no,
  .outcome-not_started,
  .outcome-skipped,
  .outcome-stopped,
  .outcome-cancelled {
    color: var(--quiet);
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::after {
      transition: none !important;
      animation: none !important;
    }
  }
`;
