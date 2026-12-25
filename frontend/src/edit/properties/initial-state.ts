import { choices, type Property } from "./property.ts";

export const initialState: Property = {
  name: "initial_state",
  usual: "last",
  more: true,
  selector: (say) => choices(say, "initial_state", ["last", "on", "off"]),
  read: (value) => (value ? "on" : "off"),
  write: (value) => value === "on",
};
