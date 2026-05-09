/**
 * Alert kinds. Producers in different modules emit into the same enum so the
 * read-side widget can render them uniformly. New kinds are added here, but the
 * producer logic lives in the owning module's spec (see Alert spec §4.1).
 */
export enum AlertKindENUM {
  // Auth (producer: connectors module — separate spec)
  AUTH_EXPIRED = 'AUTH_EXPIRED',
  AUTH_RECOVERED = 'AUTH_RECOVERED',

  // Runs (producer: this spec, runs module)
  RUN_FAILED = 'RUN_FAILED',
  RUN_RECOVERED = 'RUN_RECOVERED',

  // Rate limits (producer: rate-limit instrumentation spec)
  RATE_LIMIT_HIGH = 'RATE_LIMIT_HIGH',

  // SLO (producer: per-flow SLA spec, future)
  SLO_BREACH = 'SLO_BREACH',

  // Ops / maintenance (producer: system jobs)
  MAINTENANCE_WINDOW = 'MAINTENANCE_WINDOW',
  DLQ_DEPTH = 'DLQ_DEPTH',
  SCHEMA_MISMATCH = 'SCHEMA_MISMATCH',

  // Budget (producer: token-svc webhook ingress)
  BUDGET_THRESHOLD_WARNING = 'BUDGET_THRESHOLD_WARNING',
  BUDGET_THRESHOLD_CUTOFF = 'BUDGET_THRESHOLD_CUTOFF',
}

export enum AlertSeverityENUM {
  CRITICAL = 'CRITICAL',
  ERROR = 'ERROR',
  WARNING = 'WARNING',
  INFO = 'INFO',
  /** Used by recovery alerts (RUN_RECOVERED, AUTH_RECOVERED). */
  SUCCESS = 'SUCCESS',
}

export enum AlertSourceENUM {
  /** Platform job (cron, DLQ monitor, etc.). */
  SYSTEM = 'SYSTEM',
  /** sourceId = vendor string (later: connectorInstanceId UUID). */
  CONNECTOR = 'CONNECTOR',
  /** sourceId = flowId. */
  FLOW = 'FLOW',
  /** sourceId = flowRunId. */
  RUN = 'RUN',
  /** sourceId = userId. */
  USER = 'USER',
}
