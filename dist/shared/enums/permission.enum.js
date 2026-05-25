"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PermissionENUM = void 0;
var PermissionENUM;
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
    PermissionENUM["DASHBOARD_VIEW"] = "DASHBOARD_VIEW";
    PermissionENUM["PRO_SERVICE_QUOTE_SUBMIT"] = "PRO_SERVICE_QUOTE_SUBMIT";
    PermissionENUM["PRO_SERVICE_QUOTE_VIEW"] = "PRO_SERVICE_QUOTE_VIEW";
    PermissionENUM["PRO_SERVICE_QUOTE_ADMIN"] = "PRO_SERVICE_QUOTE_ADMIN";
    // Dependency graph
    PermissionENUM["ORG_DEPENDENCY_GRAPH_READ"] = "ORG_DEPENDENCY_GRAPH_READ";
    PermissionENUM["ORG_DEPENDENCY_GRAPH_ADMIN"] = "ORG_DEPENDENCY_GRAPH_ADMIN";
    // Budget management
    PermissionENUM["ORG_BUDGET_MANAGE"] = "ORG_BUDGET_MANAGE";
    // On-prem agents
    PermissionENUM["AGENT_CREATE"] = "AGENT_CREATE";
    PermissionENUM["AGENT_READ"] = "AGENT_READ";
    PermissionENUM["AGENT_UPDATE"] = "AGENT_UPDATE";
    PermissionENUM["AGENT_DELETE"] = "AGENT_DELETE";
})(PermissionENUM || (exports.PermissionENUM = PermissionENUM = {}));
