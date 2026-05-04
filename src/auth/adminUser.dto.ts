import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsEmail, IsEnum, IsIn, IsInt, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';
import { RoleENUM } from '../shared/enums/role.enum';

export class CreateUserDTO {
  @ApiProperty({ description: 'Email address (used as the user identifier).' })
  @IsEmail()
  emailOrUserName: string;

  @ApiProperty({ description: 'Display name.' })
  @IsString()
  @MinLength(1)
  name: string;

  @ApiProperty({ description: 'Temporary password — admin distributes out-of-band. Must be >= 8 chars.' })
  @IsString()
  @MinLength(8)
  temporaryPassword: string;
}

export class UpdateUserDTO {
  @ApiPropertyOptional({ description: 'Display name.' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Whether the account can log in.' })
  @IsBoolean()
  @IsOptional()
  isAccountActive?: boolean;
}

export class GrantPlatformRoleDTO {
  @ApiProperty({ enum: RoleENUM, description: 'PLATFORM_ADMIN or SUPER_ADMIN only — service rejects org-scoped roles.' })
  @IsEnum(RoleENUM)
  roleENUM: RoleENUM;
}

export type UserStatusFilter = 'active' | 'inactive';
export type PlatformRoleFilter = 'PLATFORM_ADMIN' | 'SUPER_ADMIN' | 'NONE';

export class ListUsersQueryDTO {
  @ApiPropertyOptional({ description: 'Substring match against name and emailOrUserName (case-insensitive).' })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ enum: ['active', 'inactive'] })
  @IsIn(['active', 'inactive'])
  @IsOptional()
  status?: UserStatusFilter;

  @ApiPropertyOptional({ enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'], description: 'NONE = users with no platform-level role.' })
  @IsIn(['PLATFORM_ADMIN', 'SUPER_ADMIN', 'NONE'])
  @IsOptional()
  platformRole?: PlatformRoleFilter;

  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({ minimum: 1, maximum: 200, default: 20 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  @IsOptional()
  pageSize?: number;
}

export class AdminUserSummaryDTO {
  @ApiProperty() userId: string;
  @ApiProperty() emailOrUserName: string;
  @ApiProperty() name: string;
  @ApiProperty() isAccountActive: boolean;
  @ApiPropertyOptional() preferredLanguage?: string;
  @ApiPropertyOptional() preferredTheme?: string;
  @ApiProperty({ description: 'ISO timestamp from standardFields.createdDate.' })
  createdAt: string;
  @ApiPropertyOptional({ enum: RoleENUM, nullable: true, description: 'PLATFORM_ADMIN | SUPER_ADMIN | null.' })
  platformRole: RoleENUM | null;
}

export class ListUsersResponseDTO {
  @ApiProperty({ type: () => AdminUserSummaryDTO, isArray: true })
  items: AdminUserSummaryDTO[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() pageSize: number;
}

export class AdminUserMembershipDTO {
  @ApiProperty() roleMembershipId: string;
  @ApiProperty({ enum: RoleENUM }) roleENUM: RoleENUM;
  @ApiPropertyOptional({ nullable: true, description: 'Null = platform-level grant.' })
  organizationId: string | null;
  @ApiProperty() isActive: boolean;
  @ApiProperty({ description: 'ISO timestamp from standardFields.createdDate.' })
  createdAt: string;
}

export class AdminUserDetailDTO extends AdminUserSummaryDTO {
  @ApiProperty({ type: () => AdminUserMembershipDTO, isArray: true })
  memberships: AdminUserMembershipDTO[];
}
