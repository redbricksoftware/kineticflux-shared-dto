"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectorCategoryENUM = void 0;
var ConnectorCategoryENUM;
(function (ConnectorCategoryENUM) {
    ConnectorCategoryENUM["HR_PAYROLL"] = "HR_PAYROLL";
    ConnectorCategoryENUM["COMMUNICATIONS"] = "COMMUNICATIONS";
    ConnectorCategoryENUM["FINANCE"] = "FINANCE";
    ConnectorCategoryENUM["LLM"] = "LLM";
    ConnectorCategoryENUM["DATA"] = "DATA";
    ConnectorCategoryENUM["DEVTOOLS"] = "DEVTOOLS";
    ConnectorCategoryENUM["OTHER"] = "OTHER";
    ConnectorCategoryENUM["STORAGE"] = "STORAGE";
    ConnectorCategoryENUM["SUPPORT"] = "SUPPORT";
    // Cloud-giant categories (Phase 7). Cross-cut storage/comms/llm/etc. with a
    // vendor-family grouping so the catalog browses by "Google" / "Microsoft" /
    // "Amazon" first, then by individual service.
    ConnectorCategoryENUM["GOOGLE"] = "GOOGLE";
    ConnectorCategoryENUM["MICROSOFT"] = "MICROSOFT";
    ConnectorCategoryENUM["AMAZON"] = "AMAZON";
})(ConnectorCategoryENUM || (exports.ConnectorCategoryENUM = ConnectorCategoryENUM = {}));
