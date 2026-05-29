import { RoleENUM } from '../shared/enums/role.enum.js';
export declare class CreateUserDTO {
    emailOrUserName: string;
    name: string;
    temporaryPassword: string;
}
export declare class UpdateUserDTO {
    name?: string;
    isAccountActive?: boolean;
}
export declare class GrantPlatformRoleDTO {
    roleENUM: RoleENUM;
}
export type UserStatusFilter = 'active' | 'inactive';
export type PlatformRoleFilter = 'PLATFORM_ADMIN' | 'SUPER_ADMIN' | 'NONE';
export declare class ListUsersQueryDTO {
    search?: string;
    status?: UserStatusFilter;
    platformRole?: PlatformRoleFilter;
    page?: number;
    pageSize?: number;
}
export declare class AdminUserSummaryDTO {
    userId: string;
    emailOrUserName: string;
    name: string;
    isAccountActive: boolean;
    preferredLanguage?: string;
    preferredTheme?: string;
    createdAt: string;
    platformRole: RoleENUM | null;
}
export declare class ListUsersResponseDTO {
    items: AdminUserSummaryDTO[];
    total: number;
    page: number;
    pageSize: number;
}
export declare class AdminUserMembershipDTO {
    roleMembershipId: string;
    roleENUM: RoleENUM;
    organizationId: string | null;
    isActive: boolean;
    createdAt: string;
}
export declare class AdminUserDetailDTO extends AdminUserSummaryDTO {
    memberships: AdminUserMembershipDTO[];
}
