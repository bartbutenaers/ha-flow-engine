/** What the integration sends, see websocket_api.py and run_log.py. */

export type NodeType =
  | "trigger"
  | "condition"
  | "action"
  | "wait"
  | "variables"
  | "repeat"
  | "wait_for_all"
  | "stop";
export type Port = "next" | "then" | "else" | "on_error";
export type Outcome =
  | "not_started"
  | "queued"
  | "running"
  | "done"
  | "yes"
  | "no"
  | "skipped"
  | "stopped"
  | "cancelled"
  | "error";

/** An error of Home Assistant, that the frontend can translate. */
export interface ErrorInfo {
  message: string;
  translation_domain?: string | null;
  translation_key?: string | null;
  translation_placeholders?: Record<string, string> | null;
}

export type Settings = Record<string, unknown>;

export interface FlowNode {
  type: NodeType;
  enabled: boolean;
  links: Partial<Record<Port, string[]>>;
  config: Settings;
}

export type FlowNodes = Record<string, FlowNode>;

export interface RunSummary {
  run_id: string;
  start: string;
  started: string;
  finished: string | null;
  outcome: Outcome;
  error: ErrorInfo | null;
}

export interface Flow {
  flow_id: string;
  entity_id: string;
  alias: string;
  description: string | null;
  mode: string;
  nodes: FlowNodes;
  layout: Record<string, unknown> | null;
  /** Only while editing, see `FlowConfig`. */
  properties?: Settings;
  last_run: RunSummary | null;
}

/** The full settings of a flow, to edit. The list has them shortened. */
export interface FlowConfig {
  version: string;
  nodes: Record<string, Settings>;
  properties: Settings;
}

export interface Problem {
  flow_id: string;
  name: string;
  error: ErrorInfo;
}

export interface Automation {
  entity_id: string;
  name: string;
  problem: ErrorInfo | null;
}

export interface FlowList {
  flows: Flow[];
  problems: Problem[];
}

export interface StepDetail {
  result?: Settings;
  error?: string;
  [key: string]: unknown;
}

export interface Step {
  node: string;
  started: string;
  finished: string | null;
  outcome: Outcome;
  error: ErrorInfo | null;
  details: Record<string, StepDetail>;
}

export interface Run extends RunSummary {
  steps: Step[];
  visits: Record<string, number>;
  links: [string, Port, string][];
}

/** One line in the drawing. */
export interface Connection {
  from: string;
  port: Port;
  to: string;
}

/** The part of Home Assistant's `hass` object that is used here. */
export interface EntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_updated: string;
}

/** One field of an action, as Home Assistant describes it. */
export interface ServiceField {
  name?: string;
  selector?: Settings;
  /** A group with more fields inside. */
  fields?: Record<string, ServiceField>;
}

export interface Hass {
  states: Record<string, EntityState | undefined>;
  /** All actions, by domain and name. */
  services?: Record<
    string,
    Record<
      string,
      {
        name?: string;
        fields?: Record<string, ServiceField>;
        target?: Settings | null;
      }
    >
  >;
  areas?: Record<string, { name: string }>;
  devices?: Record<
    string,
    { name: string | null; name_by_user: string | null }
  >;
  language: string;
  /** A switch of Home Assistant, see `ui/debug.ts`. */
  debugConnection?: boolean;
  config: { time_zone: string };
  locale?: { time_format?: string; time_zone?: string };
  connection: {
    subscribeEvents(callback: () => void, event: string): Promise<() => void>;
    subscribeMessage<T>(
      callback: (message: T) => void,
      message: Record<string, unknown>
    ): Promise<() => void>;
  };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>
  ): Promise<unknown>;
  localize?(key: string, values?: Record<string, string>): string;
  loadBackendTranslation?(category: string): Promise<unknown>;
  loadFragmentTranslation?(fragment: string): Promise<unknown>;
  formatEntityState?(state: EntityState, value?: string): string;
}
