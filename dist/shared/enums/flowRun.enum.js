export var RunStatusENUM;
(function (RunStatusENUM) {
    RunStatusENUM["QUEUED"] = "QUEUED";
    RunStatusENUM["RUNNING"] = "RUNNING";
    RunStatusENUM["SUCCEEDED"] = "SUCCEEDED";
    RunStatusENUM["FAILED"] = "FAILED";
    RunStatusENUM["TIMED_OUT"] = "TIMED_OUT";
    RunStatusENUM["CANCELLED"] = "CANCELLED";
})(RunStatusENUM || (RunStatusENUM = {}));
export var RunTriggerENUM;
(function (RunTriggerENUM) {
    RunTriggerENUM["API"] = "API";
    RunTriggerENUM["MANUAL_UI"] = "MANUAL_UI";
    RunTriggerENUM["MANUAL_RERUN"] = "MANUAL_RERUN";
    RunTriggerENUM["WEBHOOK"] = "WEBHOOK";
    RunTriggerENUM["SCHEDULE"] = "SCHEDULE";
    RunTriggerENUM["MCP"] = "MCP";
    RunTriggerENUM["TEMPLATE_TEST"] = "TEMPLATE_TEST";
    RunTriggerENUM["POLLING"] = "POLLING";
    RunTriggerENUM["ASSIST"] = "ASSIST";
    /** Run enqueued by a streaming trigger session (e.g. Kafka). */
    RunTriggerENUM["STREAMING"] = "STREAMING";
})(RunTriggerENUM || (RunTriggerENUM = {}));
export var RunPriorityTierENUM;
(function (RunPriorityTierENUM) {
    RunPriorityTierENUM["HIGH"] = "HIGH";
    RunPriorityTierENUM["DEFAULT"] = "DEFAULT";
    RunPriorityTierENUM["LOW"] = "LOW";
})(RunPriorityTierENUM || (RunPriorityTierENUM = {}));
export var FlowRunKindENUM;
(function (FlowRunKindENUM) {
    FlowRunKindENUM["FULL"] = "FULL";
    FlowRunKindENUM["PARTIAL"] = "PARTIAL";
})(FlowRunKindENUM || (FlowRunKindENUM = {}));
/** User-selected input mode for a manual rerun (spec 2026-07-18-rerun-ux D1/D2). */
export var RerunInputModeENUM;
(function (RerunInputModeENUM) {
    RerunInputModeENUM["ORIGINAL"] = "ORIGINAL";
    RerunInputModeENUM["NONE"] = "NONE";
})(RerunInputModeENUM || (RerunInputModeENUM = {}));
/** Which graph a manual rerun executes (spec D3). */
export var RerunVersionModeENUM;
(function (RerunVersionModeENUM) {
    RerunVersionModeENUM["CURRENT"] = "CURRENT";
    RerunVersionModeENUM["ORIGINAL"] = "ORIGINAL";
})(RerunVersionModeENUM || (RerunVersionModeENUM = {}));
