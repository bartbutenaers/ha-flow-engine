/** The properties of a flow. A new one is a file here, a line below, and its texts. */

import { alias } from "./alias.ts";
import { description } from "./description.ts";
import { initialState } from "./initial-state.ts";
import { maxExceeded } from "./max-exceeded.ts";
import { maxSteps } from "./max-steps.ts";
import { max } from "./max.ts";
import { mode } from "./mode.ts";
import type { Property } from "./property.ts";
import { triggerVariables } from "./trigger-variables.ts";

export const PROPERTIES: Property[] = [
  alias,
  description,
  mode,
  max,
  initialState,
  maxExceeded,
  maxSteps,
  triggerVariables,
];
