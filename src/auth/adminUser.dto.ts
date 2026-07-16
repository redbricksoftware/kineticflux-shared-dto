import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsEmail, IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { RoleENUM } from '../shared/enums/role.enum.js';

export class CreateUserDTO {
  @ApiProperty({
    description: 'Email address (used as the user identifier).',
    example: 'jane@acme.com',
    type: String,
    format: 'email',
  })
  @IsEmail()
  emailOrUserName!: string;

  @ApiProperty({
    description: 'Display name.',
    example: 'Jane Doe',
    type: String,
  })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name!: string;

  @ApiProperty({
    description: 'Temporary password — admin distributes out-of-band. Must be >= 12 chars; strength is additionally gated server-side (zxcvbn score >= 3).',
    example: 'temp-correct-horse-staple',
    type: String,
    minLength: 12,
  })
  @IsString()
  @MinLength(12)
  @MaxLength(128)
  temporaryPassword!: string;
}

export class UpdateUserDTO {
  @ApiPropertyOptional({
    description: 'Display name.',
    example: 'Jane Doe',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({
    description: 'Whether the account can log in.',
    example: true,
    type: Boolean,
  })
  @IsBoolean()
  @IsOptional()
  isAccountActive?: boolean;
}

export class GrantPlatformRoleDTO {
  @ApiProperty({
    enum: [RoleENUM.PLATFORM_ADMIN, RoleENUM.SUPER_ADMIN],
    enumName: 'PlatformRoleENUM',
    description: 'PLATFORM_ADMIN or SUPER_ADMIN only — org-scoped roles are rejected.',
  })
  @IsIn([RoleENUM.PLATFORM_ADMIN, RoleENUM.SUPER_ADMIN])
  roleENUM!: RoleENUM;
}

export type UserStatusFilter = 'active' | 'inactive';
export type PlatformRoleFilter = 'PLATFORM_ADMIN' | 'SUPER_ADMIN' | 'NONE';

export class ListUsersQueryDTO {
  @ApiPropertyOptional({
    description: 'Substring match against name and emailOrUserName (case-insensitive).',
    example: 'jane',
    type: String,
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter by account status.',
    enum: ['active', 'inactive'],
    example: 'active',
  })
  @IsIn(['active', 'inactive'])
  @IsOptional()
  status?: UserStatusFilter;

  @ApiPropertyOptional({
    description: 'Filter by platform-level role. NONE = users with no platform-level role.',
    enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'],
    example: 'NONE',
  })
  @IsIn(['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'])
  @IsOptional()
  platformRole?: PlatformRoleFilter;

  @ApiPropertyOptional({
    description: '1-based page number.',
    example: 1,
    type: Number,
    minimum: 1,
    default: 1,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({
    description: 'Items per page (1..200).',
    example: 20,
    type: Number,
    minimum: 1,
    maximum: 200,
    default: 20,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  @IsOptional()
  pageSize?: number;
}

export class AdminUserSummaryDTO {
  @ApiProperty({
    description: 'Stable UUID for this user.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  userId!: string;

  @ApiProperty({
    description: 'Email address used as the login identifier.',
    example: 'jane@acme.com',
    type: String,
    format: 'email',
  })
  emailOrUserName!: string;

  @ApiProperty({
    description: 'Display name.',
    example: 'Jane Doe',
    type: String,
  })
  name!: string;

  @ApiProperty({
    description: 'Whether the account can log in.',
    example: true,
    type: Boolean,
  })
  isAccountActive!: boolean;

  @ApiPropertyOptional({
    description: 'Preferred language code.',
    example: 'en',
    type: String,
  })
  preferredLanguage?: string;

  @ApiPropertyOptional({
    description: 'Preferred theme.',
    example: 'light',
    type: String,
  })
  preferredTheme?: string;

  @ApiProperty({
    description: 'ISO timestamp from standardFields.createdDate.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: string;

  @ApiProperty({
    enum: [RoleENUM.PLATFORM_ADMIN, RoleENUM.SUPER_ADMIN],
    enumName: 'PlatformRoleENUM',
    nullable: true,
    description: 'Platform-level role on this user, or null. Always present (value or null). PLATFORM_ADMIN | SUPER_ADMIN | null.',
  })
  platformRole!: RoleENUM | null;
}

export class ListUsersResponseDTO {
  @ApiProperty({
    type: () => AdminUserSummaryDTO,
    isArray: true,
    description: 'Page of users matching the query.',
  })
  items!: AdminUserSummaryDTO[];

  @ApiProperty({
    description: 'Total user count across all pages.',
    example: 137,
    type: Number,
  })
  total!: number;

  @ApiProperty({
    description: 'Current page number (echoed from query).',
    example: 1,
    type: Number,
  })
  page!: number;

  @ApiProperty({
    description: 'Page size used for this response.',
    example: 20,
    type: Number,
  })
  pageSize!: number;
}

export class AdminUserMembershipDTO {
  @ApiProperty({
    description: 'Stable UUID for this role membership.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  roleMembershipId!: string;

  @ApiProperty({
    enum: RoleENUM,
    enumName: 'RoleENUM',
    description: 'Role granted by this membership.',
  })
  roleENUM!: RoleENUM;

  @ApiProperty({
    description: 'Organization scope. Null = platform-level grant.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  organizationId!: string | null;

  @ApiProperty({
    description: 'Whether the membership is currently active.',
    example: true,
    type: Boolean,
  })
  isActive!: boolean;

  @ApiProperty({
    description: 'ISO timestamp from standardFields.createdDate.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: string;
}

export class AdminUserDetailDTO extends AdminUserSummaryDTO {
  @ApiProperty({
    type: () => AdminUserMembershipDTO,
    isArray: true,
    description: 'All role memberships for the user (platform + per-organization).',
  })
  memberships!: AdminUserMembershipDTO[];
}
