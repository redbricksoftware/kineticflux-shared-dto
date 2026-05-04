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
    (0, swagger_1.ApiProperty)({ description: 'Email address (used as the user identifier).' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Temporary password — admin distributes out-of-band. Must be >= 8 chars.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "temporaryPassword", void 0);
class UpdateUserDTO {
    name;
    isAccountActive;
}
exports.UpdateUserDTO = UpdateUserDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Display name.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateUserDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the account can log in.' }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateUserDTO.prototype, "isAccountActive", void 0);
class GrantPlatformRoleDTO {
    roleENUM;
}
exports.GrantPlatformRoleDTO = GrantPlatformRoleDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: role_enum_1.RoleENUM, description: 'PLATFORM_ADMIN or SUPER_ADMIN only — service rejects org-scoped roles.' }),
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
    (0, swagger_1.ApiPropertyOptional)({ description: 'Substring match against name and emailOrUserName (case-insensitive).' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: ['active', 'inactive'] }),
    (0, class_validator_1.IsIn)(['active', 'inactive']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'], description: 'NONE = users with no platform-level role.' }),
    (0, class_validator_1.IsIn)(['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "platformRole", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minimum: 1, default: 1 }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ListUsersQueryDTO.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minimum: 1, maximum: 200, default: 20 }),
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
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], AdminUserSummaryDTO.prototype, "isAccountActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp from standardFields.createdDate.' }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: role_enum_1.RoleENUM, nullable: true, description: 'PLATFORM_ADMIN | SUPER_ADMIN | null.' }),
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
    (0, swagger_1.ApiProperty)({ type: () => AdminUserSummaryDTO, isArray: true }),
    __metadata("design:type", Array)
], ListUsersResponseDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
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
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "roleMembershipId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: role_enum_1.RoleENUM }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "roleENUM", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'Null = platform-level grant.' }),
    __metadata("design:type", Object)
], AdminUserMembershipDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], AdminUserMembershipDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp from standardFields.createdDate.' }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "createdAt", void 0);
class AdminUserDetailDTO extends AdminUserSummaryDTO {
    memberships;
}
exports.AdminUserDetailDTO = AdminUserDetailDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => AdminUserMembershipDTO, isArray: true }),
    __metadata("design:type", Array)
], AdminUserDetailDTO.prototype, "memberships", void 0);
