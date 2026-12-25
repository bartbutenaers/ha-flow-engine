import { mdiCallMerge } from "@mdi/js";

import { text } from "../strings/index.ts";
import type { NodeKind } from "./kind.ts";

export const waitForAll: NodeKind = {
  type: "wait_for_all",
  label: "type_wait_for_all",
  icon: mdiCallMerge,
  color: "var(--quiet)",
  matches: (config) => "wait_for_all" in config,
  ports: () => ["next"],
  editor: () => [],
  add: { label: "merge", config: { wait_for_all: null } },
  describe: (hass) => text(hass.language, "merge"),
  explain: (hass, _node, step) =>
    text(
      hass.language,
      step.outcome === "running" ? "paths_waiting" : "paths_in"
    ),
};
