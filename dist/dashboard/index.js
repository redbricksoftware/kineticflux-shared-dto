// Dashboard read-side projections — see
// `meta/docs/superpowers/specs/2026-05-08-integration-dashboard-v1-design.md`.
//
// These DTOs are wire shapes for the dashboard endpoints under
// `/organizations/:orgId/dashboard/...`. They are read-only projections; they
// never round-trip through write paths.
export * from './dashboardKpis.dto.js';
export * from './dashboardThroughput.dto.js';
export * from './connectorHealth.dto.js';
export * from './connectorStatusRow.dto.js';
export * from './dashboardAlert.dto.js';
export * from './topFlowsRow.dto.js';
export * from './successHeatmap.dto.js';
