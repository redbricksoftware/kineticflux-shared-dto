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
// Dashboard read-side projections — see
// `meta/docs/superpowers/specs/2026-05-08-integration-dashboard-v1-design.md`.
//
// These DTOs are wire shapes for the dashboard endpoints under
// `/organizations/:orgId/dashboard/...`. They are read-only projections; they
// never round-trip through write paths.
__exportStar(require("./dashboardKpis.dto"), exports);
__exportStar(require("./dashboardThroughput.dto"), exports);
__exportStar(require("./connectorHealth.dto"), exports);
__exportStar(require("./connectorStatusRow.dto"), exports);
__exportStar(require("./dashboardAlert.dto"), exports);
__exportStar(require("./topFlowsRow.dto"), exports);
__exportStar(require("./successHeatmap.dto"), exports);
