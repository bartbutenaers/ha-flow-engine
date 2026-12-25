import type { Property } from "./property.ts";

export const alias: Property = {
  name: "alias",
  required: true,
  selector: () => ({ text: {} }),
};
