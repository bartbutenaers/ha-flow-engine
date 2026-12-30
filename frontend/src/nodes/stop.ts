import { mdiStop } from "@mdi/js";

import { text } from "../strings/index.ts";
import { valueAt } from "../values/value.ts";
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
  values: (hass, config) => ({
    values: [
      valueAt(config, ["stop"], {
        label: text(hass.language, "value_reason"),
        shown: String(config["stop"] ?? ""),
        selector: { text: {} },
        // A stop without a reason is still a stop.
        change: (reason) => ({ ...config, stop: reason ?? "" }),
      }),
    ],
  }),
  explain: (hass) => text(hass.language, "stopped"),
};
