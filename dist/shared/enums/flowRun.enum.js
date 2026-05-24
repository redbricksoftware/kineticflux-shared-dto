"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlowRunKindENUM = exports.RunPriorityTierENUM = exports.RunTriggerENUM = exports.RunStatusENUM = void 0;
var RunStatusENUM;
(function (RunStatusENUM) {
    RunStatusENUM["QUEUED"] = "QUEUED";
    RunStatusENUM["RUNNING"] = "RUNNING";
    RunStatusENUM["SUCCEEDED"] = "SUCCEEDED";
    RunStatusENUM["FAILED"] = "FAILED";
    RunStatusENUM["TIMED_OUT"] = "TIMED_OUT";
    RunStatusENUM["CANCELLED"] = "CANCELLED";
})(RunStatusENUM || (exports.RunStatusENUM = RunStatusENUM = {}));
var RunTriggerENUM;
(function (RunTriggerENUM) {
    RunTriggerENUM["API"] = "API";
    RunTriggerENUM["MANUAL_UI"] = "MANUAL_UI";
    RunTriggerENUM["MANUAL_RERUN"] = "MANUAL_RERUN";
    RunTriggerENUM["WEBHOOK"] = "WEBHOOK";
    RunTriggerENUM["SCHEDULE"] = "SCHEDULE";
    RunTriggerENUM["MCP"] = "MCP";
    RunTriggerENUM["TEMPLATE_TEST"] = "TEMPLATE_TEST";
    RunTriggerENUM["POLLING"] = "POLLING";
})(RunTriggerENUM || (exports.RunTriggerENUM = RunTriggerENUM = {}));
var RunPriorityTierENUM;
(function (RunPriorityTierENUM) {
    RunPriorityTierENUM["HIGH"] = "HIGH";
    RunPriorityTierENUM["DEFAULT"] = "DEFAULT";
    RunPriorityTierENUM["LOW"] = "LOW";
})(RunPriorityTierENUM || (exports.RunPriorityTierENUM = RunPriorityTierENUM = {}));
var FlowRunKindENUM;
(function (FlowRunKindENUM) {
    FlowRunKindENUM["FULL"] = "FULL";
    FlowRunKindENUM["PARTIAL"] = "PARTIAL";
})(FlowRunKindENUM || (exports.FlowRunKindENUM = FlowRunKindENUM = {}));
