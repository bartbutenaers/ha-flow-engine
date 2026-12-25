import { choices, type Property } from "./property.ts";

const LEVELS = ["silent", "debug", "info", "warning", "error", "critical"];

export const maxExceeded: Property = {
  name: "max_exceeded",
  usual: "warning",
  more: true,
  selector: (say) => choices(say, "max_exceeded", LEVELS),
  // People write it in capitals too.
  read: (value) => String(value).toLowerCase(),
};
