import { mdiHelp } from "@mdi/js";

import { errorText, isObject, limits, list, stateText } from "../format.ts";
import { text, type TextKey } from "../strings/index.ts";
import type { Step, StepDetail } from "../types.ts";
import { keywordValues } from "./keyword-values.ts";
import { describeKeyword } from "./keywords.ts";
import type { NodeKind } from "./kind.ts";

/** These can be written without the word `condition`, such as `or: [...]`. */
const GROUPS = ["and", "or", "not"];

const keywordOf = (config: Record<string, unknown>) =>
  config["condition"] ?? GROUPS.find((key) => key in config);

/** The one measurement that decided a condition, if there is exactly one. */
function measurement(step: Step): StepDetail | undefined {
  const found = Object.entries(step.details).filter(
    ([path, detail]) => path !== "" && detail.result && "state" in detail.result
  );
  return found.length === 1 ? found[0]![1] : undefined;
}

export const condition: NodeKind = {
  type: "condition",
  label: "type_condition",
  icon: mdiHelp,
  color: "var(--purple-color, #926bc7)",
  matches: (config) => keywordOf(config) !== undefined || "condition" in config,
  ports: () => ["then", "else"],
  portText: { then: "yes", else: "no" },
  twoSided: true,
  editor: "condition",
  describe: (hass, config) =>
    describeKeyword(hass, "conditions", String(keywordOf(config)), config),
  values: (hass, config) =>
    keywordValues(hass, "conditions", String(keywordOf(config)), config),

  explain(hass, node, step) {
    const say = (key: TextKey, values = {}) => text(hass.language, key, values);
    const met = step.outcome === "yes";
    if (step.error) {
      const error = errorText(step.error, hass);
      return say("no_error", { error });
    }
    const result = measurement(step)?.result;
    if (!result) return say(met ? "yes_plain" : "no_plain");

    const entity = list(node.config["entity_id"])[0] as string | undefined;
    // The state of an attribute does not have the unit or translation of the entity.
    const id = node.config["attribute"] === undefined ? entity : undefined;
    const value = stateText(hass, id, result["state"]);
    // When it was not met, Home Assistant tells which limit was the reason. When it was
    // met it tells nothing, so show both limits from the settings.
    const range = met
      ? limits(hass, node.config["above"], node.config["below"])
      : limits(
          hass,
          result["wanted_state_above"],
          result["wanted_state_below"]
        );
    if (range) {
      return met
        ? say("yes_limits", { value, limits: range })
        : say("no_value", { value, wanted: range });
    }
    if (met) return say("yes_value", { value });
    const wanted = list(node.config["state"] ?? result["wanted_state"]);
    if (!wanted.length || wanted.some(isObject)) return say("no_plain");
    return say("no_value", {
      value,
      wanted: wanted.map((item) => stateText(hass, id, item)).join(", "),
    });
  },
};
