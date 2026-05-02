import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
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
