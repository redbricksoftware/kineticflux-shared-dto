// Dashboard read-side projections — see
// `meta/docs/superpowers/specs/2026-05-08-integration-dashboard-v1-design.md`.
//
// These DTOs are wire shapes for the dashboard endpoints under
// `/organizations/:orgId/dashboard/...`. They are read-only projections; they
// never round-trip through write paths.
export * from './dashboardKpis.dto';
export * from './dashboardThroughput.dto';
export * from './connectorHealth.dto';
export * from './connectorStatusRow.dto';
export * from './dashboardAlert.dto';
export * from './topFlowsRow.dto';
export * from './successHeatmap.dto';
