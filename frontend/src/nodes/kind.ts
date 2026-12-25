/** What the panel has to know of every type of node. */

import type { Dialog } from "../edit/flow-settings.ts";
import type { TextKey } from "../strings/index.ts";
import type {
  FlowNode,
  Hass,
  NodeType,
  Port,
  Settings,
  Step,
} from "../types.ts";

/** A setting of our own, for a node that Home Assistant has no editor for. */
export interface Field {
  label: TextKey;
  /** As in Home Assistant, see https://www.home-assistant.io/docs/blueprint/selectors/ */
  selector: Record<string, unknown>;
  value: unknown;
  /** Return the settings of the node with another value. */
  change(value: unknown): Settings;
}

export interface NodeKind {
  type: NodeType;
  label: TextKey;
  icon: string;
  /** From the theme, for the circle around the icon. */
  color: string;

  /** Return if these settings are for this type, the same as `matches` in `nodes/`. */
  matches(config: Settings): boolean;
  /** The connections that are possible, the same as `links_of` in `nodes/`. */
  ports(config: Settings): Port[];
  /** The word next to a connection, when it is not the usual one. */
  portText?: Partial<Record<Port, TextKey>>;
  /** Both sides are for the normal way, so a new node can go behind either. */
  twoSided?: boolean;
  /** A flow starts here, so nothing can lead to it. */
  starts?: boolean;

  /** What it is set to do, in a few words. */
  describe(hass: Hass, config: Settings): string;
  /** What happened, for as far as it is not the same for every type. */
  explain?(hass: Hass, node: FlowNode, step: Step): string;

  /** One step that can be tried on its own. */
  runs?: boolean;

  /** The editor of Home Assistant for the settings, or fields of our own. */
  editor: Dialog | ((config: Settings) => Field[]);
  /** A button to add one, when the dialog of Home Assistant does not have it. */
  add?: { label: TextKey; config: Settings };
  /** The setting that a flow does with connections, so this cannot be added. */
  refuses?(config: Settings): string | undefined;
  /** Take out what is a node of its own in a flow. */
  clean?(config: Settings): Settings;
  /** What to call a new one that has no name, if not after the type. */
  nameOf?(config: Settings): string | undefined;
}
