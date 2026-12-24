/** What the integration sends, see websocket_api.py and run_log.py. */

export type NodeType = "trigger" | "condition" | "action" | "wait_for_all" | "stop";
export type Port = "next" | "then" | "else";
export type Outcome =
  | "queued"
  | "running"
  | "done"
  | "yes"
  | "no"
  | "skipped"
  | "stopped"
  | "cancelled"
  | "error";

export type Settings = Record<string, unknown>;

export interface FlowNode {
  type: NodeType;
  enabled: boolean;
  next: string[];
  then: string[];
  else: string[];
  config: Settings;
}

export type FlowNodes = Record<string, FlowNode>;

export interface RunSummary {
  run_id: string;
  start: string;
  started: string;
  finished: string | null;
  outcome: Outcome;
  error: string | null;
}

export interface Flow {
  flow_id: string;
  entity_id: string;
  alias: string;
  description: string | null;
  mode: string;
  nodes: FlowNodes;
  layout: Record<string, unknown> | null;
  last_run: RunSummary | null;
}

export interface Problem {
  flow_id: string;
  name: string;
  error: string;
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
  error: string | null;
  details: Record<string, StepDetail>;
}

export interface Run extends RunSummary {
  steps: Step[];
  visits: Record<string, number>;
  links: [string, Port, string][];
}

/** The part of Home Assistant's `hass` object that is used here. */
export interface EntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_updated: string;
}

export interface Hass {
  states: Record<string, EntityState | undefined>;
  language: string;
  config: { time_zone: string };
  locale?: { time_format?: string; time_zone?: string };
  connection: {
    subscribeEvents(callback: () => void, event: string): Promise<() => void>;
  };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: Record<string, unknown>,
  ): Promise<unknown>;
  formatEntityState?(state: EntityState, value?: string): string;
}
