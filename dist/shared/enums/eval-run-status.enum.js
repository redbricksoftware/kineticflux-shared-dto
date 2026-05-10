"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvalRunStatusENUM = void 0;
/**
 * Lifecycle of an eval run. PENDING → RUNNING → (COMPLETED | ABORTED | FAILED).
 * FAILED is reached at runtime when erroredCells == totalCells (e.g. all auth-failed).
 */
var EvalRunStatusENUM;
(function (EvalRunStatusENUM) {
    EvalRunStatusENUM["PENDING"] = "PENDING";
    EvalRunStatusENUM["RUNNING"] = "RUNNING";
    EvalRunStatusENUM["COMPLETED"] = "COMPLETED";
    EvalRunStatusENUM["ABORTED"] = "ABORTED";
    EvalRunStatusENUM["FAILED"] = "FAILED";
})(EvalRunStatusENUM || (exports.EvalRunStatusENUM = EvalRunStatusENUM = {}));
