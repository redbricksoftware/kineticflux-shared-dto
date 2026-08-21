import { PermissionENUM } from '../../../src/shared/enums/permission.enum.js';

describe('PermissionENUM — ORG_BUDGET_MANAGE', () => {
  it('exposes ORG_BUDGET_MANAGE as a string-valued member', () => {
    expect(PermissionENUM.ORG_BUDGET_MANAGE).toBe('ORG_BUDGET_MANAGE');
  });
});

// DTO-ARCH-012: PermissionENUM is the platform's entire RBAC vocabulary
// (svc guards, seeds, PermissionsRESTGuard) and is Postgres-backed — adding a
// TS enum value requires a coordinated ALTER TYPE migration in svc, and the
// package had no full-inventory tooling guard for it at all (only ONE of its
// 34 members was pinned). This full-inventory snapshot turns every future
// rename/add/remove into a conscious, reviewable diff on this exact list —
// if this test fails after an intentional enum change, update the expected
// list AND land the matching svc ALTER TYPE migration in the same change.
describe('PermissionENUM — full inventory snapshot (DTO-ARCH-012)', () => {
  it('matches the pinned member list exactly', () => {
    expect(Object.values(PermissionENUM).sort()).toEqual(
      [
        'SUPER_ADMIN_SUPER_ADMIN',
        'PLATFORM_ADMIN',
        'PLATFORM_IMPERSONATE',
        'ORGANIZATION_READ',
        'ORGANIZATION_UPDATE',
        'ORGANIZATION_DELETE',
        'FLOW_READ',
        'FLOW_EDIT',
        'FLOW_EXECUTE',
        'FLOW_PUBLISH',
        'FLOW_DELETE',
        'MEMBERSHIP_MANAGE',
        'SECRET_MANAGE',
        'MANAGE_ORG_VAULT',
        'VIEW_ORG_VAULT_STATUS',
        'TEMPLATE_CREATE_PLATFORM',
        'TEMPLATE_CREATE_ORG',
        'TEMPLATE_EDIT',
        'TEMPLATE_DELETE',
        'CATEGORY_MANAGE',
        'ASSIST_PLATFORM_CONFIGURE',
        'ASSIST_ORG_CONFIGURE',
        'CONNECTOR_MANAGE',
        'CONSENT_NOTICE_MANAGE',
        'DASHBOARD_VIEW',
        'PRO_SERVICE_QUOTE_SUBMIT',
        'PRO_SERVICE_QUOTE_VIEW',
        'PRO_SERVICE_QUOTE_ADMIN',
        'ORG_DEPENDENCY_GRAPH_READ',
        'ORG_DEPENDENCY_GRAPH_ADMIN',
        'ORG_BUDGET_MANAGE',
        'BILLING_MANAGE',
        'FLUX_PRICING_CONFIGURE',
        'FLUX_PRICING_VIEW',
        'AGENT_CREATE',
        'AGENT_READ',
        'AGENT_UPDATE',
        'AGENT_DELETE',
        'TIER_CONFIGURE',
        'TIER_VIEW',
        'TIER_MODEL_DISCLOSE',
        'PROVIDER_ALLOWLIST_MANAGE',
        'MCP_SERVER_READ',
        'MCP_SERVER_MANAGE',
        // Added by the connector-apps epic (8a8fca8); its svc ALTER TYPE
        // migration is 1781200000000-CreateConnectorOauthApps. The epic
        // updated the enum but missed this pin — repaired 2026-08-21.
        'CONNECTOR_APP_CONFIGURE',
      ].sort(),
    );
  });
});
