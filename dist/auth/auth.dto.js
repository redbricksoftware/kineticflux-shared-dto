var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsObject, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { PermissionENUM } from '../shared/enums/permission.enum.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
export class LoginDTO {
    emailOrUserName;
    password;
}
__decorate([
    ApiProperty({
        description: 'Email address used as the user identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    IsEmail(),
    __metadata("design:type", String)
], LoginDTO.prototype, "emailOrUserName", void 0);
__decorate([
    ApiProperty({
        description: 'Plaintext password.',
        example: 'correct-horse-battery-staple',
        type: String,
    }),
    IsString(),
    MinLength(1),
    __metadata("design:type", String)
], LoginDTO.prototype, "password", void 0);
export class RefreshTokenRequestDTO {
    refreshToken;
}
__decorate([
    ApiProperty({
        description: 'The opaque refresh token issued at login. Normally read from the HttpOnly cookie; this DTO is only used by non-browser clients.',
        example: 'eyJhbGciOiJIUzI1NiJ9...',
        type: String,
    }),
    IsString(),
    MinLength(1),
    __metadata("design:type", String)
], RefreshTokenRequestDTO.prototype, "refreshToken", void 0);
export class ChangePasswordDTO {
    oldPassword;
    newPassword;
}
__decorate([
    ApiProperty({
        description: "The user's current password.",
        example: 'old-password-123',
        type: String,
    }),
    IsString(),
    MinLength(1),
    __metadata("design:type", String)
], ChangePasswordDTO.prototype, "oldPassword", void 0);
__decorate([
    ApiProperty({
        description: 'The new password (>= 12 chars). Strength is additionally gated server-side (zxcvbn score >= 3).',
        example: 'correct-horse-battery-staple',
        type: String,
        minLength: 12,
    }),
    IsString(),
    MinLength(12),
    MaxLength(128),
    __metadata("design:type", String)
], ChangePasswordDTO.prototype, "newPassword", void 0);
export class PasswordResetRequestDTO {
    emailOrUserName;
}
__decorate([
    ApiProperty({
        description: 'Email address used as the user identifier (same shape as LoginDTO).',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    IsEmail(),
    __metadata("design:type", String)
], PasswordResetRequestDTO.prototype, "emailOrUserName", void 0);
export class PasswordResetConfirmDTO {
    token;
    newPassword;
}
__decorate([
    ApiProperty({
        description: 'Opaque reset token from the password-reset email (format: "<userId>.<uuid>"). Must be at least 8 non-whitespace characters.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e.abcd1234-5678-90ab-cdef-1234567890ab',
        type: String,
    }),
    IsString(),
    Matches(/^\S{8,}$/, { message: 'token must be a non-whitespace string of at least 8 characters' }),
    __metadata("design:type", String)
], PasswordResetConfirmDTO.prototype, "token", void 0);
__decorate([
    ApiProperty({
        description: 'The new password (>= 12 chars). Strength is additionally gated server-side (zxcvbn score >= 3).',
        example: 'correct-horse-battery-staple',
        type: String,
        minLength: 12,
    }),
    IsString(),
    MinLength(12),
    MaxLength(128),
    __metadata("design:type", String)
], PasswordResetConfirmDTO.prototype, "newPassword", void 0);
export class UpdateProfileDTO {
    name;
    preferredLanguage;
    preferredTheme;
    notificationPreferences;
}
__decorate([
    ApiPropertyOptional({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MaxLength(255),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Preferred language code (e.g. "en").',
        example: 'en',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MaxLength(5),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "preferredLanguage", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Preferred theme (e.g. "light"/"dark").',
        example: 'light',
        type: String,
    }),
    IsString(),
    IsOptional(),
    MaxLength(16),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "preferredTheme", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Notification preferences (free-form jsonb).',
        type: 'object',
        additionalProperties: true,
    }),
    IsObject(),
    IsOptional(),
    MaxJsonSize(16 * 1024),
    __metadata("design:type", Object)
], UpdateProfileDTO.prototype, "notificationPreferences", void 0);
export class UserSummaryDTO {
    userId;
    emailOrUserName;
    name;
    preferredLanguage;
    preferredTheme;
    isAccountActive;
    mustChangePassword;
}
__decorate([
    ApiProperty({
        description: 'Stable UUID for this user.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "userId", void 0);
__decorate([
    ApiProperty({
        description: 'Email address used as the login identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "emailOrUserName", void 0);
__decorate([
    ApiProperty({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Preferred language code.',
        example: 'en',
        type: String,
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "preferredLanguage", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Preferred theme.',
        example: 'light',
        type: String,
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "preferredTheme", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], UserSummaryDTO.prototype, "isAccountActive", void 0);
__decorate([
    ApiProperty({
        description: 'True while the user must change their (temporary) password before using the API.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], UserSummaryDTO.prototype, "mustChangePassword", void 0);
export class LoginResponseDTO {
    accessToken;
    user;
}
__decorate([
    ApiProperty({
        description: 'Short-lived JWT access token. Send as `Authorization: Bearer <token>` for non-cookie clients.',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        type: String,
    }),
    __metadata("design:type", String)
], LoginResponseDTO.prototype, "accessToken", void 0);
__decorate([
    ApiProperty({
        description: 'Authenticated user summary.',
        type: () => UserSummaryDTO,
    }),
    __metadata("design:type", UserSummaryDTO)
], LoginResponseDTO.prototype, "user", void 0);
export class UserPermissionEntryDTO {
    organizationId;
    permissions;
}
__decorate([
    ApiPropertyOptional({
        description: 'Organization scope for these permissions. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], UserPermissionEntryDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        enum: PermissionENUM,
        enumName: 'PermissionENUM',
        isArray: true,
        description: 'Permission codes granted within the scope (organizationId).',
    }),
    __metadata("design:type", Array)
], UserPermissionEntryDTO.prototype, "permissions", void 0);
export class UserAccessResponseDTO {
    userPermissions;
}
__decorate([
    ApiProperty({
        type: () => UserPermissionEntryDTO,
        isArray: true,
        description: 'One entry per scope (platform + each organization the user belongs to).',
    }),
    __metadata("design:type", Array)
], UserAccessResponseDTO.prototype, "userPermissions", void 0);
export class MembershipSummaryDTO {
    roleMembershipId;
    roleId;
    organizationId;
    isActive;
}
__decorate([
    ApiProperty({
        description: 'Stable UUID for this role membership.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], MembershipSummaryDTO.prototype, "roleMembershipId", void 0);
__decorate([
    ApiProperty({
        description: 'UUID of the granted role.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], MembershipSummaryDTO.prototype, "roleId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Organization the role applies to. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], MembershipSummaryDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the membership is currently active.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], MembershipSummaryDTO.prototype, "isActive", void 0);
export class ProfileResponseDTO {
    user;
    memberships;
}
__decorate([
    ApiProperty({
        description: 'Authenticated user summary.',
        type: () => UserSummaryDTO,
    }),
    __metadata("design:type", UserSummaryDTO)
], ProfileResponseDTO.prototype, "user", void 0);
__decorate([
    ApiProperty({
        type: () => MembershipSummaryDTO,
        isArray: true,
        description: 'All role memberships for the user (platform + per-organization).',
    }),
    __metadata("design:type", Array)
], ProfileResponseDTO.prototype, "memberships", void 0);
