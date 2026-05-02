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
class LoginDTO {
    emailOrUserName;
    password;
}
exports.LoginDTO = LoginDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address used as the user identifier.' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], LoginDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Plaintext password.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], LoginDTO.prototype, "password", void 0);
class RefreshTokenRequestDTO {
    refreshToken;
}
exports.RefreshTokenRequestDTO = RefreshTokenRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The opaque refresh token issued at login.' }),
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
    (0, swagger_1.ApiProperty)({ description: 'The user\'s current password.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], ChangePasswordDTO.prototype, "oldPassword", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The new password (>= 8 chars).' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
    __metadata("design:type", String)
], ChangePasswordDTO.prototype, "newPassword", void 0);
class PasswordResetRequestDTO {
    emailOrUserName;
}
exports.PasswordResetRequestDTO = PasswordResetRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address used as the user identifier (same shape as LoginDTO).' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], PasswordResetRequestDTO.prototype, "emailOrUserName", void 0);
class PasswordResetConfirmDTO {
    token;
    newPassword;
}
exports.PasswordResetConfirmDTO = PasswordResetConfirmDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Opaque reset token from the password-reset email (format: "<userId>.<uuid>").' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], PasswordResetConfirmDTO.prototype, "token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The new password (>= 8 chars).' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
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
    (0, swagger_1.ApiPropertyOptional)({ description: 'Display name.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Preferred language code (e.g. "en").' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Preferred theme (e.g. "light"/"dark").' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateProfileDTO.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Notification preferences (free-form jsonb).' }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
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
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], UserSummaryDTO.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], UserSummaryDTO.prototype, "isAccountActive", void 0);
class LoginResponseDTO {
    accessToken;
    refreshToken;
    user;
}
exports.LoginResponseDTO = LoginResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LoginResponseDTO.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LoginResponseDTO.prototype, "refreshToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => UserSummaryDTO }),
    __metadata("design:type", UserSummaryDTO)
], LoginResponseDTO.prototype, "user", void 0);
class UserPermissionEntryDTO {
    organizationId;
    permissions;
}
exports.UserPermissionEntryDTO = UserPermissionEntryDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Null = platform-level grant.', nullable: true }),
    __metadata("design:type", Object)
], UserPermissionEntryDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: permission_enum_1.PermissionENUM, isArray: true }),
    __metadata("design:type", Array)
], UserPermissionEntryDTO.prototype, "permissions", void 0);
class UserAccessResponseDTO {
    userPermissions;
}
exports.UserAccessResponseDTO = UserAccessResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => UserPermissionEntryDTO, isArray: true }),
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
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], MembershipSummaryDTO.prototype, "roleMembershipId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], MembershipSummaryDTO.prototype, "roleId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], MembershipSummaryDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], MembershipSummaryDTO.prototype, "isActive", void 0);
class ProfileResponseDTO {
    user;
    memberships;
}
exports.ProfileResponseDTO = ProfileResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => UserSummaryDTO }),
    __metadata("design:type", UserSummaryDTO)
], ProfileResponseDTO.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => MembershipSummaryDTO, isArray: true }),
    __metadata("design:type", Array)
], ProfileResponseDTO.prototype, "memberships", void 0);
