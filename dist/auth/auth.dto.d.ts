import { PermissionENUM } from '../shared/enums/permission.enum.js';
export declare class LoginDTO {
    emailOrUserName: string;
    password: string;
}
export declare class RefreshTokenRequestDTO {
    refreshToken: string;
}
export declare class ChangePasswordDTO {
    oldPassword: string;
    newPassword: string;
}
export declare class PasswordResetRequestDTO {
    emailOrUserName: string;
}
export declare class PasswordResetConfirmDTO {
    token: string;
    newPassword: string;
}
export declare class UpdateProfileDTO {
    name?: string;
    preferredLanguage?: string;
    preferredTheme?: string;
    notificationPreferences?: Record<string, unknown>;
}
export declare class UserSummaryDTO {
    userId: string;
    emailOrUserName: string;
    name: string;
    preferredLanguage?: string;
    preferredTheme?: string;
    isAccountActive: boolean;
    mustChangePassword: boolean;
}
export declare class LoginResponseDTO {
    accessToken: string;
    user: UserSummaryDTO;
}
export declare class UserPermissionEntryDTO {
    organizationId: string | null;
    permissions: PermissionENUM[];
}
export declare class UserAccessResponseDTO {
    userPermissions: UserPermissionEntryDTO[];
}
export declare class MembershipSummaryDTO {
    roleMembershipId: string;
    roleId: string;
    organizationId: string | null;
    isActive: boolean;
}
export declare class ProfileResponseDTO {
    user: UserSummaryDTO;
    memberships: MembershipSummaryDTO[];
}
