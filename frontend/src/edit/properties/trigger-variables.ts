import type { Property } from "./property.ts";

export const triggerVariables: Property = {
  name: "trigger_variables",
  more: true,
  selector: () => ({ object: {} }),
};
