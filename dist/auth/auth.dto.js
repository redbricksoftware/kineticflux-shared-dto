"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileResponseDTO = exports.MembershipSummaryDTO = exports.UserAccessResponseDTO = exports.UserPermissionEntryDTO = exports.LoginResponseDTO = exports.UserSummaryDTO = exports.UpdateProfileDTO = exports.PasswordResetConfirmDTO = exports.PasswordResetRequestDTO = exports.ChangePasswordDTO = exports.RefreshTokenRequestDTO = exports.LoginDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const permission_enum_1 = require("../shared/enums/permission.enum");
const maxJsonSize_validator_1 = require("../shared/validators/maxJsonSize.validator");
class LoginDTO {
    emailOrUserName;
    password;
}
exports.LoginDTO = LoginDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address used as the user identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], LoginDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Plaintext password.',
        example: 'correct-horse-battery-staple',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], LoginDTO.prototype, "password", void 0);
class RefreshTokenRequestDTO {
    refreshToken;
}
exports.RefreshTokenRequestDTO = RefreshTokenRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The opaque refresh token issued at login. Normally read from the HttpOnly cookie; this DTO is only used by non-browser clients.',
        example: 'eyJhbGciOiJIUzI1NiJ9...',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], RefreshTokenRequestDTO.prototype, "refreshToken", void 0);
class ChangePasswordDTO {
    oldPassword;
    newPassword;
}
exports.ChangePasswordDTO = ChangePasswordDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "The user's current password.",
        example: 'old-password-123',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], ChangePasswordDTO.prototype, "oldPassword", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The new password (>= 12 chars). Strength is additionally gated server-side (zxcvbn score >= 3).',
        example: 'correct-horse-battery-staple',
        type: String,
        minLength: 12,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(12),
    __metadata("design:type", String)
], ChangePasswordDTO.prototype, "newPassword", void 0);
class PasswordResetRequestDTO {
    emailOrUserName;
}
exports.PasswordResetRequestDTO = PasswordResetRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address used as the user identifier (same shape as LoginDTO).',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], PasswordResetRequestDTO.prototype, "emailOrUserName", void 0);
class PasswordResetConfirmDTO {
    token;
    newPassword;
}
exports.PasswordResetConfirmDTO = PasswordResetConfirmDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Opaque reset token from the password-reset email (format: "<userId>.<uuid>").',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e.abcd1234-5678-90ab-cdef-1234567890ab',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], PasswordResetConfirmDTO.prototype, "token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The new password (>= 12 chars). Strength is additionally gated server-side (zxcvbn score >= 3).',
        example: 'correct-horse-battery-staple',
        type: String,
        minLength: 12,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(12),
    __metadata("design:type", String)
], PasswordResetConfirmDTO.prototype, "newPassword", void 0);
class UpdateProfileDTO {
    name;
    preferredLanguage;
    preferredTheme;
    notificationPreferences;
}
exports.UpdateProfileDTO = UpdateProfileDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred language code (e.g. "en").',
        example: 'en',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred theme (e.g. "light"/"dark").',
        example: 'light',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Notification preferences (free-form jsonb).',
        type: 'object',
        additionalProperties: true,
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(16 * 1024),
    __metadata("design:type", Object)
], UpdateProfileDTO.prototype, "notificationPreferences", void 0);
class UserSummaryDTO {
    userId;
    emailOrUserName;
    name;
    preferredLanguage;
    preferredTheme;
    isAccountActive;
}
exports.UserSummaryDTO = UserSummaryDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this user.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address used as the login identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred language code.',
        example: 'en',
        type: String,
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred theme.',
        example: 'light',
        type: String,
    }),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], UserSummaryDTO.prototype, "isAccountActive", void 0);
class LoginResponseDTO {
    accessToken;
    user;
}
exports.LoginResponseDTO = LoginResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Short-lived JWT access token. Send as `Authorization: Bearer <token>` for non-cookie clients.',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        type: String,
    }),
    __metadata("design:type", String)
], LoginResponseDTO.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Authenticated user summary.',
        type: () => UserSummaryDTO,
    }),
    __metadata("design:type", UserSummaryDTO)
], LoginResponseDTO.prototype, "user", void 0);
class UserPermissionEntryDTO {
    organizationId;
    permissions;
}
exports.UserPermissionEntryDTO = UserPermissionEntryDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization scope for these permissions. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], UserPermissionEntryDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: permission_enum_1.PermissionENUM,
        enumName: 'PermissionENUM',
        isArray: true,
        description: 'Permission codes granted within the scope (organizationId).',
    }),
    __metadata("design:type", Array)
], UserPermissionEntryDTO.prototype, "permissions", void 0);
class UserAccessResponseDTO {
    userPermissions;
}
exports.UserAccessResponseDTO = UserAccessResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => UserPermissionEntryDTO,
        isArray: true,
        description: 'One entry per scope (platform + each organization the user belongs to).',
    }),
    __metadata("design:type", Array)
], UserAccessResponseDTO.prototype, "userPermissions", void 0);
class MembershipSummaryDTO {
    roleMembershipId;
    roleId;
    organizationId;
    isActive;
}
exports.MembershipSummaryDTO = MembershipSummaryDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this role membership.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], MembershipSummaryDTO.prototype, "roleMembershipId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'UUID of the granted role.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], MembershipSummaryDTO.prototype, "roleId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization the role applies to. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], MembershipSummaryDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the membership is currently active.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], MembershipSummaryDTO.prototype, "isActive", void 0);
class ProfileResponseDTO {
    user;
    memberships;
}
exports.ProfileResponseDTO = ProfileResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Authenticated user summary.',
        type: () => UserSummaryDTO,
    }),
    __metadata("design:type", UserSummaryDTO)
], ProfileResponseDTO.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => MembershipSummaryDTO,
        isArray: true,
        description: 'All role memberships for the user (platform + per-organization).',
    }),
    __metadata("design:type", Array)
], ProfileResponseDTO.prototype, "memberships", void 0);
