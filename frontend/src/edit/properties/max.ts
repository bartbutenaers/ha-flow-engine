import { numberTo, type Property } from "./property.ts";

export const max: Property = {
  name: "max",
  usual: 10,
  // The other modes never have more than one run.
  shows: (form) => form["mode"] === "queued" || form["mode"] === "parallel",
  selector: () => numberTo(100),
};
