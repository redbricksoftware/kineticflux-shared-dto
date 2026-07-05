import { RoleENUM } from '../shared/enums/role.enum.js';

/**
 * Org-role ordering used for ConsentNotice.minAckRole checks.
 * Platform roles (PLATFORM_ADMIN / SUPER_ADMIN) are intentionally absent:
 * they are not org members and can never sign on behalf of an org.
 */
export const ORG_ROLE_RANK: Readonly<Record<string, number>> = {
  [RoleENUM.VIEWER]: 1,
  [RoleENUM.MEMBER]: 2,
  [RoleENUM.OPERATOR]: 3,
  [RoleENUM.ADMIN]: 4,
  [RoleENUM.OWNER]: 5,
};

export function orgRoleAtLeast(role: RoleENUM, min: RoleENUM): boolean {
  const a = ORG_ROLE_RANK[role];
  const b = ORG_ROLE_RANK[min];
  return a !== undefined && b !== undefined && a >= b;
}
