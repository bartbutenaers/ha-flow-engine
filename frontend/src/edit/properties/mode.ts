import { choices, type Property } from "./property.ts";

export const mode: Property = {
  name: "mode",
  usual: "single",
  selector: (say) =>
    choices(say, "mode", ["single", "restart", "queued", "parallel"]),
};
