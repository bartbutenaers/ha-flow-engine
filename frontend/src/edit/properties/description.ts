import type { Property } from "./property.ts";

export const description: Property = {
  name: "description",
  selector: () => ({ text: { multiline: true } }),
};
