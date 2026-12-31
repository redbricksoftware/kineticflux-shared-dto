export enum RunStatusENUM {
  QUEUED = 'QUEUED',
  RUNNING = 'RUNNING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  TIMED_OUT = 'TIMED_OUT',
  CANCELLED = 'CANCELLED',
}

export enum RunTriggerENUM {
  API = 'API',
  MANUAL_UI = 'MANUAL_UI',
  MANUAL_RERUN = 'MANUAL_RERUN',
  WEBHOOK = 'WEBHOOK',
  SCHEDULE = 'SCHEDULE',
  MCP = 'MCP',
  TEMPLATE_TEST = 'TEMPLATE_TEST',
  POLLING = 'POLLING',
  ASSIST = 'ASSIST',
  /** Run enqueued by a streaming trigger session (e.g. Kafka). */
  STREAMING = 'STREAMING',
}

export enum RunPriorityTierENUM {
  HIGH = 'HIGH',
  DEFAULT = 'DEFAULT',
  LOW = 'LOW',
}

/**
 * The name under which metrics and the health page show the waiting runs of each priority tier. There is no queue of this
 * name: the runs wait in the database, and a worker claims them there (`runner_v1.claim_next_run`).
 */
export const RUN_QUEUE_BY_TIER = {
  [RunPriorityTierENUM.DEFAULT]: 'runs-default',
  [RunPriorityTierENUM.HIGH]: 'runs-high',
  [RunPriorityTierENUM.LOW]: 'runs-low',
} as const satisfies Record<RunPriorityTierENUM, string>;

export type RunQueueName = (typeof RUN_QUEUE_BY_TIER)[RunPriorityTierENUM];

export const RUN_QUEUE_NAMES: readonly RunQueueName[] = Object.values(RUN_QUEUE_BY_TIER);

export enum FlowRunKindENUM {
  FULL = 'FULL',
  PARTIAL = 'PARTIAL',
  /**
   * Editor "test this node" execution: exactly the `targetVertexId` vertex runs,
   * with NO upstream ancestors and NO incoming edges. The caller's inputs are
   * supplied directly as the vertex's seed (keyed under its vertex id in
   * `FlowRun.inputs`), which is what distinguishes it from PARTIAL — a PARTIAL
   * run executes the whole upstream cone and derives the target's inputs from it.
   */
  SINGLE_VERTEX = 'SINGLE_VERTEX',
}

/** User-selected input mode for a manual rerun (spec 2026-07-18-rerun-ux D1/D2). */
export enum RerunInputModeENUM {
  ORIGINAL = 'ORIGINAL',
  NONE = 'NONE',
}

/** Which graph a manual rerun executes (spec D3). */
export enum RerunVersionModeENUM {
  CURRENT = 'CURRENT',
  ORIGINAL = 'ORIGINAL',
}
