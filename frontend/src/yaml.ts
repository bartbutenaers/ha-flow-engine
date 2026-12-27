import { isObject } from "./format.ts";

/**
 * Shows settings as YAML, for people to read. It is never saved, so it does not have to
 * be perfect.
 */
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
          (Array.isArray(item) && item.length) ||
          (isObject(item) && Object.keys(item).length);
        return nested
          ? `${indent}${key}:\n${toYaml(item, `${indent}  `)}`
          : `${indent}${key}: ${toYaml(item)}`.trimEnd();
      })
      .join("\n");
  }
  if (value === null || value === undefined) return "";
  if (typeof value === "string") {
    // These need quotes. Without them, YAML reads them as a number, as true or false,
    // or as a sign with a meaning.
    const risky =
      /^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i;
    return risky.test(value) ? JSON.stringify(value) : value;
  }
  return String(value);
}
