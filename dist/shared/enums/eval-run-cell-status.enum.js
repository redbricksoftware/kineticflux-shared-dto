"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvalRunCellStatusENUM = void 0;
/**
 * Per-cell outcome. PASSED/FAILED are validation outcomes; ERRORED is a real
 * error in the provider/judge call; SKIPPED means CostGuard drained this cell.
 */
var EvalRunCellStatusENUM;
(function (EvalRunCellStatusENUM) {
    EvalRunCellStatusENUM["PENDING"] = "PENDING";
    EvalRunCellStatusENUM["RUNNING"] = "RUNNING";
    EvalRunCellStatusENUM["PASSED"] = "PASSED";
    EvalRunCellStatusENUM["FAILED"] = "FAILED";
    EvalRunCellStatusENUM["ERRORED"] = "ERRORED";
    EvalRunCellStatusENUM["SKIPPED"] = "SKIPPED";
})(EvalRunCellStatusENUM || (exports.EvalRunCellStatusENUM = EvalRunCellStatusENUM = {}));
