import { mdiStop } from "@mdi/js";

import { text } from "../strings/index.ts";
import type { NodeKind } from "./kind.ts";

export const stop: NodeKind = {
  type: "stop",
  label: "type_stop",
  icon: mdiStop,
  color: "var(--quiet)",
  matches: (config) => "stop" in config,
  ports: () => [],
  editor: "action",
  // The reason that somebody wrote is a sentence, not a name.
  describe: (_hass, config) => (config["stop"] ? String(config["stop"]) : ""),
  explain: (hass) => text(hass.language, "stopped"),
};
