import { RoleENUM } from '../shared/enums/role.enum.js';
/**
 * Org-role ordering used for ConsentNotice.minAckRole checks.
 * Platform roles (PLATFORM_ADMIN / SUPER_ADMIN) are intentionally absent:
 * they are not org members and can never sign on behalf of an org.
 */
export declare const ORG_ROLE_RANK: Readonly<Record<string, number>>;
export declare function orgRoleAtLeast(role: RoleENUM, min: RoleENUM): boolean;
