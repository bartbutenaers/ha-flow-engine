/** Show names, values and times as Home Assistant does. */

import { text } from "./strings/index.ts";
import type { ErrorInfo, Hass } from "./types.ts";

export const list = (value: unknown): unknown[] =>
  value === undefined || value === null
    ? []
    : Array.isArray(value)
      ? value
      : [value];

export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * The text of an error, in the language of the person. When there is none, the English
 * text that came with the error.
 */
export function errorText(err: unknown, hass: Hass): string {
  const info = (err ?? {}) as Partial<ErrorInfo>;
  const { translation_domain: domain, translation_key: key } = info;
  const translated =
    domain && key
      ? hass.localize?.(
          `component.${domain}.exceptions.${key}.message`,
          info.translation_placeholders ?? {}
        )
      : undefined;
  return translated || String(info.message ?? err);
}

export function entityName(hass: Hass, entityId: unknown): string {
  const name = hass.states[String(entityId)]?.attributes["friendly_name"];
  return typeof name === "string" && name ? name : String(entityId);
}

/** A value of an entity as Home Assistant shows it: translated, and with its unit. */
export function stateText(
  hass: Hass,
  entityId: string | undefined,
  value: unknown
): string {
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
  const zone =
    hass.locale?.time_zone === "server" ? hass.config.time_zone : undefined;
  const format = hass.locale?.time_format;
  const options: Intl.DateTimeFormatOptions = {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  if (format === "12" || format === "24") {
    options.hourCycle = format === "12" ? "h12" : "h23";
  }
  const dayOf = (value: Date) =>
    value.toLocaleDateString("en-CA", { timeZone: zone });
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
    seconds < 3600
      ? (["minute", "second", 60] as const)
      : (["hour", "minute", 3600] as const);
  const rest = Math.floor((seconds % size) / (size / 60));
  const first = show(Math.floor(seconds / size), large);
  return rest ? `${first} ${show(rest, small)}` : first;
}

export const secondsBetween = (step: {
  started: string;
  finished: string | null;
}) =>
  step.finished
    ? (Date.parse(step.finished) - Date.parse(step.started)) / 1000
    : 0;

/**
 * The seconds in a delay from YAML, which can be written in several ways. Nothing when
 * it is a template, because then nobody knows before it runs.
 */
export function delaySeconds(delay: unknown): number | undefined {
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
    days: 86400,
    hours: 3600,
    minutes: 60,
    seconds: 1,
    milliseconds: 0.001,
  };
  let total = 0;
  for (const [unit, amount] of Object.entries(delay)) {
    const value = Number(amount) * (sizes[unit] ?? NaN);
    if (Number.isNaN(value)) return undefined;
    total += value;
  }
  return total;
}

export function limits(hass: Hass, above: unknown, below: unknown): string {
  const parts: string[] = [];
  if (above !== undefined) {
    parts.push(text(hass.language, "above", { limit: String(above) }));
  }
  if (below !== undefined) {
    parts.push(text(hass.language, "below", { limit: String(below) }));
  }
  return parts.join(` ${text(hass.language, "and")} `);
}
