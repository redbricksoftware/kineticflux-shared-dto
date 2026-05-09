"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertSourceENUM = exports.AlertSeverityENUM = exports.AlertKindENUM = void 0;
/**
 * Alert kinds. Producers in different modules emit into the same enum so the
 * read-side widget can render them uniformly. New kinds are added here, but the
 * producer logic lives in the owning module's spec (see Alert spec §4.1).
 */
var AlertKindENUM;
(function (AlertKindENUM) {
    // Auth (producer: connectors module — separate spec)
    AlertKindENUM["AUTH_EXPIRED"] = "AUTH_EXPIRED";
    AlertKindENUM["AUTH_RECOVERED"] = "AUTH_RECOVERED";
    // Runs (producer: this spec, runs module)
    AlertKindENUM["RUN_FAILED"] = "RUN_FAILED";
    AlertKindENUM["RUN_RECOVERED"] = "RUN_RECOVERED";
    // Rate limits (producer: rate-limit instrumentation spec)
    AlertKindENUM["RATE_LIMIT_HIGH"] = "RATE_LIMIT_HIGH";
    // SLO (producer: per-flow SLA spec, future)
    AlertKindENUM["SLO_BREACH"] = "SLO_BREACH";
    // Ops / maintenance (producer: system jobs)
    AlertKindENUM["MAINTENANCE_WINDOW"] = "MAINTENANCE_WINDOW";
    AlertKindENUM["DLQ_DEPTH"] = "DLQ_DEPTH";
    AlertKindENUM["SCHEMA_MISMATCH"] = "SCHEMA_MISMATCH";
    // Budget (producer: token-svc webhook ingress)
    AlertKindENUM["BUDGET_THRESHOLD_WARNING"] = "BUDGET_THRESHOLD_WARNING";
    AlertKindENUM["BUDGET_THRESHOLD_CUTOFF"] = "BUDGET_THRESHOLD_CUTOFF";
})(AlertKindENUM || (exports.AlertKindENUM = AlertKindENUM = {}));
var AlertSeverityENUM;
(function (AlertSeverityENUM) {
    AlertSeverityENUM["CRITICAL"] = "CRITICAL";
    AlertSeverityENUM["ERROR"] = "ERROR";
    AlertSeverityENUM["WARNING"] = "WARNING";
    AlertSeverityENUM["INFO"] = "INFO";
    /** Used by recovery alerts (RUN_RECOVERED, AUTH_RECOVERED). */
    AlertSeverityENUM["SUCCESS"] = "SUCCESS";
})(AlertSeverityENUM || (exports.AlertSeverityENUM = AlertSeverityENUM = {}));
var AlertSourceENUM;
(function (AlertSourceENUM) {
    /** Platform job (cron, DLQ monitor, etc.). */
    AlertSourceENUM["SYSTEM"] = "SYSTEM";
    /** sourceId = vendor string (later: connectorInstanceId UUID). */
    AlertSourceENUM["CONNECTOR"] = "CONNECTOR";
    /** sourceId = flowId. */
    AlertSourceENUM["FLOW"] = "FLOW";
    /** sourceId = flowRunId. */
    AlertSourceENUM["RUN"] = "RUN";
    /** sourceId = userId. */
    AlertSourceENUM["USER"] = "USER";
})(AlertSourceENUM || (exports.AlertSourceENUM = AlertSourceENUM = {}));
