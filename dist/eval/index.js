"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
// REDUNDANCY (2026-05-28 prod-review, shared-dto item H): this barrel ships TWO
// parallel DTO families for the same concepts:
//   - test cases:  EvalTestCaseDTO/CreateEvalTestCaseDTO (eval-test-case.dto)
//                  vs TestCaseDTO/CreateTestCaseDTO (test-case.dto)
//   - run cells:   EvalRunCellDTO (eval-run-cell.dto) vs RunCellDTO (run-cell.dto)
// eval-svc imports from BOTH families today, so deleting either set here would
// break eval-svc's build. Consolidation onto a single family is owned by Lane E
// (eval-svc call-site migration first, then prune the dead exports here). Do not
// remove exports from this barrel without that coordinated change.
__exportStar(require("./eval-test-case.entity"), exports);
__exportStar(require("./eval-test-case-tool.entity"), exports);
__exportStar(require("./eval-validation-rule.dto"), exports);
__exportStar(require("./eval-test-case.dto"), exports);
__exportStar(require("./eval-driver.dto"), exports);
__exportStar(require("./eval-validation-result.dto"), exports);
__exportStar(require("./eval-dry-run.dto"), exports);
__exportStar(require("./eval-run-cell.dto"), exports);
__exportStar(require("./model-selection.dto"), exports);
__exportStar(require("./test-case.dto"), exports);
__exportStar(require("./run.dto"), exports);
__exportStar(require("./run-cell.dto"), exports);
__exportStar(require("./catalog.dto"), exports);
__exportStar(require("./eval-settings.dto"), exports);
__exportStar(require("./create-cell-on-run.dto"), exports);
