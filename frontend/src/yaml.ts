import { isObject } from "./format.ts";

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
    // Without quotes, YAML would read these as something else than text.
    const risky =
      /^$|^[\s\-?:,[\]{}#&*!|>'"%@`]|: | #|\n|^(on|off|yes|no|true|false|null|~)$|^[\d.+-]+$/i;
    return risky.test(value) ? JSON.stringify(value) : value;
  }
  return String(value);
}
