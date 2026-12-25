/** Say in plain words what a node does, and what happened there. */

import { text } from "./strings.ts";
import type { FlowNode, Hass, Run, Step, StepDetail } from "./types.ts";

const list = (value: unknown): unknown[] =>
  value === undefined || value === null ? [] : Array.isArray(value) ? value : [value];

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function entityName(hass: Hass, entityId: unknown): string {
  const name = hass.states[String(entityId)]?.attributes["friendly_name"];
  return typeof name === "string" && name ? name : String(entityId);
}

/** A value of an entity, as Home Assistant shows it. */
function stateText(hass: Hass, entityId: string | undefined, value: unknown): string {
  const state = entityId ? hass.states[entityId] : undefined;
  const plain = String(value);
  if (!state) return plain;
  if (typeof value === "string" && hass.formatEntityState) {
    return hass.formatEntityState(state, value);
  }
  const unit = state.attributes["unit_of_measurement"];
  return unit ? `${plain} ${String(unit)}` : plain;
}

export function clock(hass: Hass, iso: string, day = false): string {
  const date = new Date(iso);
  const zone = hass.locale?.time_zone === "server" ? hass.config.time_zone : undefined;
  const format = hass.locale?.time_format;
  const options: Intl.DateTimeFormatOptions = {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  if (format === "12" || format === "24") options.hourCycle = format === "12" ? "h12" : "h23";
  const dayOf = (value: Date) => value.toLocaleDateString("en-CA", { timeZone: zone });
  if (day && dayOf(date) !== dayOf(new Date())) {
    options.day = "numeric";
    options.month = "short";
  }
  return new Intl.DateTimeFormat(hass.language, options).format(date);
}

export function duration(hass: Hass, seconds: number): string {
  const show = (value: number, unit: string) =>
    new Intl.NumberFormat(hass.language, {
      style: "unit",
      unit,
      unitDisplay: "short",
      maximumFractionDigits: value < 10 && unit === "second" ? 1 : 0,
    }).format(value);
  if (seconds < 60) return show(seconds, "second");
  const [large, small, size] =
    seconds < 3600 ? ["minute", "second", 60] as const : ["hour", "minute", 3600] as const;
  const rest = Math.floor((seconds % size) / (size / 60));
  const first = show(Math.floor(seconds / size), large);
  return rest ? `${first} ${show(rest, small)}` : first;
}

const secondsBetween = (step: { started: string; finished: string | null }) =>
  step.finished ? (Date.parse(step.finished) - Date.parse(step.started)) / 1000 : 0;

/** How long it took, or nothing if that was no time at all. */
export function runDuration(
  hass: Hass,
  run: { started: string; finished: string | null },
): string {
  const seconds = secondsBetween(run);
  return seconds < 0.1 ? "" : duration(hass, seconds);
}

/** `lamp_aan` reads better as "Lamp aan". */
export function nodeTitle(id: string, node: FlowNode): string {
  const alias = node.config["alias"];
  if (typeof alias === "string" && alias) return alias;
  const words = id.replaceAll("_", " ").trim() || id;
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const isWait = (node: FlowNode) =>
  ["delay", "wait_template", "wait_for_trigger"].some((key) => key in node.config);

/** Seconds in a delay from YAML, if it is not a template. */
function delaySeconds(delay: unknown): number | undefined {
  if (typeof delay === "number") return delay;
  if (typeof delay === "string") {
    const parts = delay.split(":").map(Number);
    if (parts.some(Number.isNaN) || parts.length > 3) return undefined;
    if (parts.length === 1) return parts[0];
    const [hours = 0, minutes = 0, seconds = 0] = parts;
    return hours * 3600 + minutes * 60 + seconds;
  }
  if (!isObject(delay)) return undefined;
  const sizes: Record<string, number> = {
    days: 86400, hours: 3600, minutes: 60, seconds: 1, milliseconds: 0.001,
  };
  let total = 0;
  for (const [unit, amount] of Object.entries(delay)) {
    const value = Number(amount) * (sizes[unit] ?? NaN);
    if (Number.isNaN(value)) return undefined;
    total += value;
  }
  return total;
}

function limits(hass: Hass, above: unknown, below: unknown): string {
  const parts: string[] = [];
  if (above !== undefined) parts.push(text(hass.language, "above", { limit: String(above) }));
  if (below !== undefined) parts.push(text(hass.language, "below", { limit: String(below) }));
  return parts.join(` ${text(hass.language, "and")} `);
}

/** What a node is set to do, in a few words. */
export function describeNode(hass: Hass, node: FlowNode): string {
  const { config } = node;
  const names = (ids: unknown) => list(ids).map((id) => entityName(hass, id)).join(", ");
  if (node.type === "wait_for_all") return text(hass.language, "merge");
  if (node.type === "stop") return config["stop"] ? String(config["stop"]) : "";
  if (node.type === "variables") return Object.keys(config["variables"] ?? {}).join(", ");
  if (node.type === "repeat") {
    const repeat = isObject(config["repeat"]) ? config["repeat"] : {};
    if ("count" in repeat) {
      return text(hass.language, "repeat_count", { count: String(repeat["count"]) });
    }
    if ("for_each" in repeat) {
      const items = list(repeat["for_each"])
        .map((item) => (isObject(item) ? "…" : String(item)))
        .join(", ");
      return text(hass.language, "repeat_each", { items });
    }
    return text(hass.language, "repeat_endless");
  }

  if (node.type === "trigger" || node.type === "condition") {
    const kind = String(
      config["trigger"] ?? config["platform"] ?? config["condition"] ??
        ["and", "or", "not"].find((key) => key in config),
    );
    const entities = names(config["entity_id"]);
    const first = list(config["entity_id"])[0] as string | undefined;
    if (kind === "numeric_state") {
      return `${entities} ${limits(hass, config["above"], config["below"])}`;
    }
    if (kind === "state") {
      const wanted = list(config["to"] ?? config["state"]);
      if (!wanted.length || wanted.some(isObject)) return entities;
      return `${entities}: ${wanted.map((value) => stateText(hass, first, value)).join(", ")}`;
    }
    const extra =
      config["at"] ?? config["event_type"] ?? config["event"] ?? config["topic"] ?? config["id"];
    return [kind.replaceAll("_", " "), entities, list(extra).filter((v) => !isObject(v)).join(", ")]
      .filter(Boolean)
      .join(" · ");
  }

  if ("delay" in config) {
    const seconds = delaySeconds(config["delay"]);
    const length = seconds === undefined ? "…" : duration(hass, seconds);
    return text(hass.language, "wait", { duration: length });
  }
  if (isWait(node)) return text(hass.language, "wait_event");
  const action = config["action"] ?? config["service"];
  if (typeof action === "string") {
    const target = isObject(config["target"]) ? config["target"]["entity_id"] : undefined;
    return [action, names(target)].filter(Boolean).join(" · ");
  }
  return Object.keys(config).filter((key) => key !== "alias" && key !== "enabled")[0] ?? "";
}

/** The one measurement that decided a condition, if there is exactly one. */
function measurement(step: Step): StepDetail | undefined {
  const found = Object.entries(step.details).filter(
    ([path, detail]) => path !== "" && detail.result && "state" in detail.result,
  );
  return found.length === 1 ? found[0]![1] : undefined;
}

function explainCondition(hass: Hass, node: FlowNode, step: Step): string {
  const say = (key: Parameters<typeof text>[1], values = {}) => text(hass.language, key, values);
  const met = step.outcome === "yes";
  if (step.error) return say("no_error", { error: step.error });
  const result = measurement(step)?.result;
  if (!result) return say(met ? "yes_plain" : "no_plain");

  const entity = list(node.config["entity_id"])[0] as string | undefined;
  // The state of an attribute does not have the unit or translation of the entity.
  const id = node.config["attribute"] === undefined ? entity : undefined;
  const value = stateText(hass, id, result["state"]);
  // Home Assistant only notes the limit that was not met.
  const range = met
    ? limits(hass, node.config["above"], node.config["below"])
    : limits(hass, result["wanted_state_above"], result["wanted_state_below"]);
  if (range) {
    return met
      ? say("yes_limits", { value, limits: range })
      : say("no_value", { value, wanted: range });
  }
  if (met) return say("yes_value", { value });
  const wanted = list(node.config["state"] ?? result["wanted_state"]);
  if (!wanted.length || wanted.some(isObject)) return say("no_plain");
  return say("no_value", {
    value,
    wanted: wanted.map((item) => stateText(hass, id, item)).join(", "),
  });
}

function explainRepeat(hass: Hass, step: Step): string {
  const result = step.details["repeat"]?.result ?? {};
  const { index, count, item, finished } = result as Record<string, string | number>;
  if (finished) return text(hass.language, "rounds_done", { count: count ?? 0 });
  if (index === undefined) return "";
  const key = count === undefined || count === null ? "round" : item === undefined ? "round_of" : "round_item";
  const shown = isObject(item) || Array.isArray(item) ? "…" : (item ?? "");
  return text(hass.language, key, { index, count: count ?? "", item: shown });
}

function explainTrigger(hass: Hass, step: Step): string {
  const time = clock(hass, step.started);
  const trigger = step.details["trigger"];
  if (!trigger || trigger["platform"] === null) return text(hass.language, "manual", { time });
  const entity = trigger["entity_id"];
  const state = trigger["to_state"];
  if (typeof entity === "string" && state !== undefined && state !== null) {
    return text(hass.language, "became", {
      name: entityName(hass, entity),
      state: stateText(hass, entity, state),
      time,
    });
  }
  return text(hass.language, "fired", { time });
}

/** What happened at one visit to a node. */
export function explainStep(hass: Hass, node: FlowNode, step: Step): string {
  const say = (key: Parameters<typeof text>[1], values = {}) => text(hass.language, key, values);
  if (step.outcome === "error") return say("failed", { error: step.error ?? "" });
  if (step.outcome === "skipped") return say("skipped");
  if (step.outcome === "cancelled") return say("interrupted");
  const time = clock(hass, step.started);

  if (node.type === "trigger") return explainTrigger(hass, step);
  if (node.type === "condition") return explainCondition(hass, node, step);
  if (node.type === "wait_for_all") {
    return say(step.outcome === "running" ? "paths_waiting" : "paths_in");
  }
  if (node.type === "stop") return say("stopped");
  if (node.type === "repeat") return explainRepeat(hass, step);
  if (step.outcome === "no") return say("too_late");
  if (step.outcome === "running") return say(isWait(node) ? "waiting_since" : "busy_since", { time });
  if (step.outcome === "stopped") return say("timed_out");
  if (isWait(node)) return say("waited", { duration: duration(hass, secondsBetween(step)) });
  return say("done_at", { time });
}

/** What happened at a node in a run, going by its last visit. */
export function explainNode(hass: Hass, id: string, node: FlowNode, run: Run): string {
  const step = lastStep(run, id);
  if (step) return explainStep(hass, node, step);
  return text(hass.language, run.visits[id] ? "times" : "not_reached", {
    count: run.visits[id] ?? 0,
  });
}

export function lastStep(run: Run, id: string): Step | undefined {
  return run.steps.findLast((step) => step.node === id);
}

/** A short YAML view, only to read. */
export function toYaml(value: unknown, indent = ""): string {
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    return value
      .map((item) => {
        const inner = toYaml(item, `${indent}  `);
        return `${indent}- ${inner.trimStart()}`;
      })
      .join("\n");
  }
  if (isObject(value)) {
    const entries = Object.entries(value);
    if (!entries.length) return "{}";
    return entries
      .map(([key, item]) => {
        const nested =
          (Array.isArray(item) && item.length) || (isObject(item) && Object.keys(item).length);
        return nested
          ? `${indent}${key}:\n${toYaml(item, `${indent}  `)}`
          : `${indent}${key}: ${toYaml(item)}`.trimEnd();
      })
      .join("\n");
  }
  if (value === null || value === undefined) return "";
  if (typeof value === "string") {
    // Without quotes, YAML would read these as something else than text.
    const risky = /^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i;
    return risky.test(value) ? JSON.stringify(value) : value;
  }
  return String(value);
}
