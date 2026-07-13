export var PermissionENUM;
(function (PermissionENUM) {
    // Platform-level (cross-org)
    PermissionENUM["SUPER_ADMIN_SUPER_ADMIN"] = "SUPER_ADMIN_SUPER_ADMIN";
    PermissionENUM["PLATFORM_ADMIN"] = "PLATFORM_ADMIN";
    PermissionENUM["PLATFORM_IMPERSONATE"] = "PLATFORM_IMPERSONATE";
    // Org-scoped
    PermissionENUM["ORGANIZATION_READ"] = "ORGANIZATION_READ";
    PermissionENUM["ORGANIZATION_UPDATE"] = "ORGANIZATION_UPDATE";
    PermissionENUM["ORGANIZATION_DELETE"] = "ORGANIZATION_DELETE";
    PermissionENUM["FLOW_READ"] = "FLOW_READ";
    PermissionENUM["FLOW_EDIT"] = "FLOW_EDIT";
    PermissionENUM["FLOW_EXECUTE"] = "FLOW_EXECUTE";
    PermissionENUM["FLOW_PUBLISH"] = "FLOW_PUBLISH";
    PermissionENUM["FLOW_DELETE"] = "FLOW_DELETE";
    PermissionENUM["MEMBERSHIP_MANAGE"] = "MEMBERSHIP_MANAGE";
    PermissionENUM["SECRET_MANAGE"] = "SECRET_MANAGE";
    PermissionENUM["MANAGE_ORG_VAULT"] = "MANAGE_ORG_VAULT";
    PermissionENUM["VIEW_ORG_VAULT_STATUS"] = "VIEW_ORG_VAULT_STATUS";
    // Templates + categories
    PermissionENUM["TEMPLATE_CREATE_PLATFORM"] = "TEMPLATE_CREATE_PLATFORM";
    PermissionENUM["TEMPLATE_CREATE_ORG"] = "TEMPLATE_CREATE_ORG";
    PermissionENUM["TEMPLATE_EDIT"] = "TEMPLATE_EDIT";
    PermissionENUM["TEMPLATE_DELETE"] = "TEMPLATE_DELETE";
    PermissionENUM["CATEGORY_MANAGE"] = "CATEGORY_MANAGE";
    PermissionENUM["ASSIST_PLATFORM_CONFIGURE"] = "ASSIST_PLATFORM_CONFIGURE";
    PermissionENUM["ASSIST_ORG_CONFIGURE"] = "ASSIST_ORG_CONFIGURE";
    PermissionENUM["CONNECTOR_MANAGE"] = "CONNECTOR_MANAGE";
    PermissionENUM["CONSENT_NOTICE_MANAGE"] = "CONSENT_NOTICE_MANAGE";
    PermissionENUM["DASHBOARD_VIEW"] = "DASHBOARD_VIEW";
    PermissionENUM["PRO_SERVICE_QUOTE_SUBMIT"] = "PRO_SERVICE_QUOTE_SUBMIT";
    PermissionENUM["PRO_SERVICE_QUOTE_VIEW"] = "PRO_SERVICE_QUOTE_VIEW";
    PermissionENUM["PRO_SERVICE_QUOTE_ADMIN"] = "PRO_SERVICE_QUOTE_ADMIN";
    // Dependency graph
    PermissionENUM["ORG_DEPENDENCY_GRAPH_READ"] = "ORG_DEPENDENCY_GRAPH_READ";
    PermissionENUM["ORG_DEPENDENCY_GRAPH_ADMIN"] = "ORG_DEPENDENCY_GRAPH_ADMIN";
    // Budget management
    PermissionENUM["ORG_BUDGET_MANAGE"] = "ORG_BUDGET_MANAGE";
    // Billing (Stripe plans/subscriptions/top-ups)
    PermissionENUM["BILLING_MANAGE"] = "BILLING_MANAGE";
    // Flux credit pricing (peg/rate-card authoring + reconciliation, spec 2026-07-05-flux-credit-core)
    PermissionENUM["FLUX_PRICING_CONFIGURE"] = "FLUX_PRICING_CONFIGURE";
    PermissionENUM["FLUX_PRICING_VIEW"] = "FLUX_PRICING_VIEW";
    // On-prem agents
    PermissionENUM["AGENT_CREATE"] = "AGENT_CREATE";
    PermissionENUM["AGENT_READ"] = "AGENT_READ";
    PermissionENUM["AGENT_UPDATE"] = "AGENT_UPDATE";
    PermissionENUM["AGENT_DELETE"] = "AGENT_DELETE";
    // Capability tiers
    PermissionENUM["TIER_CONFIGURE"] = "TIER_CONFIGURE";
    PermissionENUM["TIER_VIEW"] = "TIER_VIEW";
    PermissionENUM["TIER_MODEL_DISCLOSE"] = "TIER_MODEL_DISCLOSE";
    PermissionENUM["PROVIDER_ALLOWLIST_MANAGE"] = "PROVIDER_ALLOWLIST_MANAGE";
    // Virtual MCP servers (program D)
    PermissionENUM["MCP_SERVER_READ"] = "MCP_SERVER_READ";
    PermissionENUM["MCP_SERVER_MANAGE"] = "MCP_SERVER_MANAGE";
})(PermissionENUM || (PermissionENUM = {}));
