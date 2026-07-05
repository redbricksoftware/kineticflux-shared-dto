import { RoleENUM } from '../../src/shared/enums/role.enum.js';
import { ORG_ROLE_RANK, orgRoleAtLeast } from '../../src/consent/consentRoleRank.js';

describe('orgRoleAtLeast', () => {
  it('orders org roles VIEWER<MEMBER<OPERATOR<ADMIN<OWNER', () => {
    expect(orgRoleAtLeast(RoleENUM.OWNER, RoleENUM.ADMIN)).toBe(true);
    expect(orgRoleAtLeast(RoleENUM.ADMIN, RoleENUM.ADMIN)).toBe(true);
    expect(orgRoleAtLeast(RoleENUM.MEMBER, RoleENUM.ADMIN)).toBe(false);
  });
  it('platform roles are never org-rankable', () => {
    expect(orgRoleAtLeast(RoleENUM.PLATFORM_ADMIN, RoleENUM.VIEWER)).toBe(false);
    expect(orgRoleAtLeast(RoleENUM.SUPER_ADMIN, RoleENUM.OWNER)).toBe(false);
    expect(ORG_ROLE_RANK[RoleENUM.PLATFORM_ADMIN]).toBeUndefined();
  });
});
