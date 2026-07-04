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
