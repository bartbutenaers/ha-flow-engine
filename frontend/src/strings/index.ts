/** The texts of the panel. A new language is a file here, and a line below. */

import { en } from "./en.ts";
import { nl } from "./nl.ts";

export type TextKey = keyof typeof en;

const languages: Record<string, typeof en> = { en, nl };

export function text(
  language: string | undefined,
  key: TextKey,
  values: Record<string, string | number> = {}
): string {
  const strings = languages[(language ?? "en").split("-")[0]!] ?? en;
  return strings[key].replace(/\{(\w+)\}/g, (_, name: string) =>
    String(values[name] ?? "")
  );
}
