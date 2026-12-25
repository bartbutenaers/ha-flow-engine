/**
 * The nodes that were copied last, also when somebody goes to another flow.
 *
 * Not the clipboard of the computer: the settings can hold the value of a secret.
 */

import type { Part } from "./changes/copy.ts";

let part: Part | undefined;

export const clipboard = {
  get part(): Part | undefined {
    return part;
  },
  set part(value: Part | undefined) {
    part = value;
  },
  get size(): number {
    return Object.keys(part?.nodes ?? {}).length;
  },
};
