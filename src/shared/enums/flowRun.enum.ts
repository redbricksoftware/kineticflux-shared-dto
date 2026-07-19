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

export enum FlowRunKindENUM {
  FULL = 'FULL',
  PARTIAL = 'PARTIAL',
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
