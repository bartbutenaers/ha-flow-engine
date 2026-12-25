import { numberTo, type Property } from "./property.ts";

export const maxSteps: Property = {
  name: "max_steps",
  usual: 1000,
  more: true,
  selector: () => numberTo(100000),
};
