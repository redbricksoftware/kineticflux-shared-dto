/**
 * Alert kinds. Producers in different modules emit into the same enum so the
 * read-side widget can render them uniformly. New kinds are added here, but the
 * producer logic lives in the owning module's spec (see Alert spec §4.1).
 */
export declare enum AlertKindENUM {
    AUTH_EXPIRED = "AUTH_EXPIRED",
    AUTH_RECOVERED = "AUTH_RECOVERED",
    RUN_FAILED = "RUN_FAILED",
    RUN_RECOVERED = "RUN_RECOVERED",
    RATE_LIMIT_HIGH = "RATE_LIMIT_HIGH",
    SLO_BREACH = "SLO_BREACH",
    MAINTENANCE_WINDOW = "MAINTENANCE_WINDOW",
    DLQ_DEPTH = "DLQ_DEPTH",
    SCHEMA_MISMATCH = "SCHEMA_MISMATCH",
    BUDGET_THRESHOLD_WARNING = "BUDGET_THRESHOLD_WARNING",
    BUDGET_THRESHOLD_CUTOFF = "BUDGET_THRESHOLD_CUTOFF"
}
export declare enum AlertSeverityENUM {
    CRITICAL = "CRITICAL",
    ERROR = "ERROR",
    WARNING = "WARNING",
    INFO = "INFO",
    /** Used by recovery alerts (RUN_RECOVERED, AUTH_RECOVERED). */
    SUCCESS = "SUCCESS"
}
export declare enum AlertSourceENUM {
    /** Platform job (cron, DLQ monitor, etc.). */
    SYSTEM = "SYSTEM",
    /** sourceId = vendor string (later: connectorInstanceId UUID). */
    CONNECTOR = "CONNECTOR",
    /** sourceId = flowId. */
    FLOW = "FLOW",
    /** sourceId = flowRunId. */
    RUN = "RUN",
    /** sourceId = userId. */
    USER = "USER"
}
