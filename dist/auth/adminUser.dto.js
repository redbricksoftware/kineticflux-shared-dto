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
import { Type } from 'class-transformer';
import { IsBoolean, IsEmail, IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { RoleENUM } from '../shared/enums/role.enum.js';
export class CreateUserDTO {
    emailOrUserName;
    name;
    temporaryPassword;
}
__decorate([
    ApiProperty({
        description: 'Email address (used as the user identifier).',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    IsEmail(),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "emailOrUserName", void 0);
__decorate([
    ApiProperty({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    IsString(),
    MinLength(1),
    MaxLength(255),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'Temporary password — admin distributes out-of-band. Must be >= 12 chars; strength is additionally gated server-side (zxcvbn score >= 3).',
        example: 'temp-correct-horse-staple',
        type: String,
        minLength: 12,
    }),
    IsString(),
    MinLength(12),
    MaxLength(128),
    __metadata("design:type", String)
], CreateUserDTO.prototype, "temporaryPassword", void 0);
export class UpdateUserDTO {
    name;
    isAccountActive;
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
], UpdateUserDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    IsBoolean(),
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateUserDTO.prototype, "isAccountActive", void 0);
export class GrantPlatformRoleDTO {
    roleENUM;
}
__decorate([
    ApiProperty({
        enum: [RoleENUM.PLATFORM_ADMIN, RoleENUM.SUPER_ADMIN],
        enumName: 'PlatformRoleENUM',
        description: 'PLATFORM_ADMIN or SUPER_ADMIN only — org-scoped roles are rejected.',
    }),
    IsIn([RoleENUM.PLATFORM_ADMIN, RoleENUM.SUPER_ADMIN]),
    __metadata("design:type", String)
], GrantPlatformRoleDTO.prototype, "roleENUM", void 0);
export class ListUsersQueryDTO {
    search;
    status;
    platformRole;
    page;
    pageSize;
}
__decorate([
    ApiPropertyOptional({
        description: 'Substring match against name and emailOrUserName (case-insensitive).',
        example: 'jane',
        type: String,
    }),
    IsString(),
    IsOptional(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "search", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Filter by account status.',
        enum: ['active', 'inactive'],
        example: 'active',
    }),
    IsIn(['active', 'inactive']),
    IsOptional(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Filter by platform-level role. NONE = users with no platform-level role.',
        enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'],
        example: 'NONE',
    }),
    IsIn(['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE']),
    IsOptional(),
    __metadata("design:type", String)
], ListUsersQueryDTO.prototype, "platformRole", void 0);
__decorate([
    ApiPropertyOptional({
        description: '1-based page number.',
        example: 1,
        type: Number,
        minimum: 1,
        default: 1,
    }),
    Type(() => Number),
    IsInt(),
    Min(1),
    IsOptional(),
    __metadata("design:type", Number)
], ListUsersQueryDTO.prototype, "page", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Items per page (1..200).',
        example: 20,
        type: Number,
        minimum: 1,
        maximum: 200,
        default: 20,
    }),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(200),
    IsOptional(),
    __metadata("design:type", Number)
], ListUsersQueryDTO.prototype, "pageSize", void 0);
export class AdminUserSummaryDTO {
    userId;
    emailOrUserName;
    name;
    isAccountActive;
    preferredLanguage;
    preferredTheme;
    createdAt;
    platformRole;
}
__decorate([
    ApiProperty({
        description: 'Stable UUID for this user.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "userId", void 0);
__decorate([
    ApiProperty({
        description: 'Email address used as the login identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "emailOrUserName", void 0);
__decorate([
    ApiProperty({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AdminUserSummaryDTO.prototype, "isAccountActive", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Preferred language code.',
        example: 'en',
        type: String,
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "preferredLanguage", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Preferred theme.',
        example: 'light',
        type: String,
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "preferredTheme", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp from standardFields.createdDate.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AdminUserSummaryDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({
        enum: [RoleENUM.PLATFORM_ADMIN, RoleENUM.SUPER_ADMIN],
        enumName: 'PlatformRoleENUM',
        nullable: true,
        description: 'Platform-level role on this user, or null. Always present (value or null). PLATFORM_ADMIN | SUPER_ADMIN | null.',
    }),
    __metadata("design:type", Object)
], AdminUserSummaryDTO.prototype, "platformRole", void 0);
export class ListUsersResponseDTO {
    items;
    total;
    page;
    pageSize;
}
__decorate([
    ApiProperty({
        type: () => AdminUserSummaryDTO,
        isArray: true,
        description: 'Page of users matching the query.',
    }),
    __metadata("design:type", Array)
], ListUsersResponseDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({
        description: 'Total user count across all pages.',
        example: 137,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "total", void 0);
__decorate([
    ApiProperty({
        description: 'Current page number (echoed from query).',
        example: 1,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "page", void 0);
__decorate([
    ApiProperty({
        description: 'Page size used for this response.',
        example: 20,
        type: Number,
    }),
    __metadata("design:type", Number)
], ListUsersResponseDTO.prototype, "pageSize", void 0);
export class AdminUserMembershipDTO {
    roleMembershipId;
    roleENUM;
    organizationId;
    isActive;
    createdAt;
}
__decorate([
    ApiProperty({
        description: 'Stable UUID for this role membership.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "roleMembershipId", void 0);
__decorate([
    ApiProperty({
        enum: RoleENUM,
        enumName: 'RoleENUM',
        description: 'Role granted by this membership.',
    }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "roleENUM", void 0);
__decorate([
    ApiProperty({
        description: 'Organization scope. Null = platform-level grant.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], AdminUserMembershipDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the membership is currently active.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AdminUserMembershipDTO.prototype, "isActive", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp from standardFields.createdDate.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AdminUserMembershipDTO.prototype, "createdAt", void 0);
export class AdminUserDetailDTO extends AdminUserSummaryDTO {
    memberships;
}
__decorate([
    ApiProperty({
        type: () => AdminUserMembershipDTO,
        isArray: true,
        description: 'All role memberships for the user (platform + per-organization).',
    }),
    __metadata("design:type", Array)
], AdminUserDetailDTO.prototype, "memberships", void 0);
