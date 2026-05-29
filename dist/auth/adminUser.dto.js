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
exports.AdminUserDetailDTO = exports.AdminUserMembershipDTO = exports.ListUsersResponseDTO = exports.AdminUserSummaryDTO = exports.ListUsersQueryDTO = exports.GrantPlatformRoleDTO = exports.UpdateUserDTO = exports.CreateUserDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const role_enum_1 = require("../shared/enums/role.enum");
class CreateUserDTO {
    emailOrUserName;
    name;
    temporaryPassword;
}
exports.CreateUserDTO = CreateUserDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address (used as the user identifier).',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Temporary password — admin distributes out-of-band. Must be >= 12 chars; strength is additionally gated server-side (zxcvbn score >= 3).',
        example: 'temp-correct-horse-staple',
        type: String,
        minLength: 12,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(12),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "temporaryPassword", void 0);
class UpdateUserDTO {
    name;
    isAccountActive;
}
exports.UpdateUserDTO = UpdateUserDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateUserDTO.prototype, "isAccountActive", void 0);
class GrantPlatformRoleDTO {
    roleENUM;
}
exports.GrantPlatformRoleDTO = GrantPlatformRoleDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: role_enum_1.RoleENUM,
        enumName: 'RoleENUM',
        description: 'PLATFORM_ADMIN or SUPER_ADMIN only — service rejects org-scoped roles.',
    }),
    (0, class_validator_1.IsEnum)(role_enum_1.RoleENUM),
    __metadata("design:type", String)
], GrantPlatformRoleDTO.prototype, "roleENUM", void 0);
class ListUsersQueryDTO {
    search;
    status;
    platformRole;
    page;
    pageSize;
}
exports.ListUsersQueryDTO = ListUsersQueryDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Substring match against name and emailOrUserName (case-insensitive).',
        example: 'jane',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Filter by account status.',
        enum: ['active', 'inactive'],
        example: 'active',
    }),
    (0, class_validator_1.IsIn)(['active', 'inactive']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Filter by platform-level role. NONE = users with no platform-level role.',
        enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'],
        example: 'NONE',
    }),
    (0, class_validator_1.IsIn)(['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "platformRole", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: '1-based page number.',
        example: 1,
        type: Number,
        minimum: 1,
        default: 1,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ListUsersQueryDTO.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Items per page (1..200).',
        example: 20,
        type: Number,
        minimum: 1,
        maximum: 200,
        default: 20,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(200),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ListUsersQueryDTO.prototype, "pageSize", void 0);
class AdminUserSummaryDTO {
    userId;
    emailOrUserName;
    name;
    isAccountActive;
    preferredLanguage;
    preferredTheme;
    createdAt;
    platformRole;
}
exports.AdminUserSummaryDTO = AdminUserSummaryDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this user.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address used as the login identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AdminUserSummaryDTO.prototype, "isAccountActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred language code.',
        example: 'en',
        type: String,
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred theme.',
        example: 'light',
        type: String,
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO timestamp from standardFields.createdDate.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: role_enum_1.RoleENUM,
        enumName: 'RoleENUM',
        nullable: true,
        description: 'Platform-level role on this user, or null. PLATFORM_ADMIN | SUPER_ADMIN | null.',
    }),
    __metadata("design:type", Object)
], AdminUserSummaryDTO.prototype, "platformRole", void 0);
class ListUsersResponseDTO {
    items;
    total;
    page;
    pageSize;
}
exports.ListUsersResponseDTO = ListUsersResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => AdminUserSummaryDTO,
        isArray: true,
        description: 'Page of users matching the query.',
    }),
    __metadata("design:type", Array)
], ListUsersResponseDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total user count across all pages.',
        example: 137,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current page number (echoed from query).',
        example: 1,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Page size used for this response.',
        example: 20,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "pageSize", void 0);
class AdminUserMembershipDTO {
    roleMembershipId;
    roleENUM;
    organizationId;
    isActive;
    createdAt;
}
exports.AdminUserMembershipDTO = AdminUserMembershipDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this role membership.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "roleMembershipId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: role_enum_1.RoleENUM,
        enumName: 'RoleENUM',
        description: 'Role granted by this membership.',
    }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "roleENUM", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization scope. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], AdminUserMembershipDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the membership is currently active.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AdminUserMembershipDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO timestamp from standardFields.createdDate.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "createdAt", void 0);
class AdminUserDetailDTO extends AdminUserSummaryDTO {
    memberships;
}
exports.AdminUserDetailDTO = AdminUserDetailDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => AdminUserMembershipDTO,
        isArray: true,
        description: 'All role memberships for the user (platform + per-organization).',
    }),
    __metadata("design:type", Array)
], AdminUserDetailDTO.prototype, "memberships", void 0);
