import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsObject, IsOptional, IsString, MinLength } from 'class-validator';
import { PermissionENUM } from '../shared/enums/permission.enum';

export class LoginDTO {
  @ApiProperty({ description: 'Email address used as the user identifier.' })
  @IsEmail()
  emailOrUserName: string;

  @ApiProperty({ description: 'Plaintext password.' })
  @IsString()
  @MinLength(1)
  password: string;
}

export class RefreshTokenRequestDTO {
  @ApiProperty({ description: 'The opaque refresh token issued at login.' })
  @IsString()
  @MinLength(1)
  refreshToken: string;
}

export class ChangePasswordDTO {
  @ApiProperty({ description: 'The user\'s current password.' })
  @IsString()
  @MinLength(1)
  oldPassword: string;

  @ApiProperty({ description: 'The new password (>= 8 chars).' })
  @IsString()
  @MinLength(8)
  newPassword: string;
}

export class PasswordResetRequestDTO {
  @ApiProperty({ description: 'Email address used as the user identifier (same shape as LoginDTO).' })
  @IsEmail()
  emailOrUserName: string;
}

export class PasswordResetConfirmDTO {
  @ApiProperty({ description: 'Opaque reset token from the password-reset email (format: "<userId>.<uuid>").' })
  @IsString()
  @MinLength(1)
  token: string;

  @ApiProperty({ description: 'The new password (>= 8 chars).' })
  @IsString()
  @MinLength(8)
  newPassword: string;
}

export class UpdateProfileDTO {
  @ApiPropertyOptional({ description: 'Display name.' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Preferred language code (e.g. "en").' })
  @IsString()
  @IsOptional()
  preferredLanguage?: string;

  @ApiPropertyOptional({ description: 'Preferred theme (e.g. "light"/"dark").' })
  @IsString()
  @IsOptional()
  preferredTheme?: string;

  @ApiPropertyOptional({ description: 'Notification preferences (free-form jsonb).' })
  @IsObject()
  @IsOptional()
  notificationPreferences?: Record<string, unknown>;
}

export class UserSummaryDTO {
  @ApiProperty() userId: string;
  @ApiProperty() emailOrUserName: string;
  @ApiProperty() name: string;
  @ApiPropertyOptional() preferredLanguage?: string;
  @ApiPropertyOptional() preferredTheme?: string;
  @ApiProperty() isAccountActive: boolean;
}

export class LoginResponseDTO {
  @ApiProperty() accessToken: string;
  @ApiProperty() refreshToken: string;
  @ApiProperty({ type: () => UserSummaryDTO }) user: UserSummaryDTO;
}

export class UserPermissionEntryDTO {
  @ApiPropertyOptional({ description: 'Null = platform-level grant.', nullable: true })
  organizationId: string | null;

  @ApiProperty({ enum: PermissionENUM, isArray: true })
  permissions: PermissionENUM[];
}

export class UserAccessResponseDTO {
  @ApiProperty({ type: () => UserPermissionEntryDTO, isArray: true })
  userPermissions: UserPermissionEntryDTO[];
}

export class MembershipSummaryDTO {
  @ApiProperty() roleMembershipId: string;
  @ApiProperty() roleId: string;
  @ApiPropertyOptional({ nullable: true }) organizationId: string | null;
  @ApiProperty() isActive: boolean;
}

export class ProfileResponseDTO {
  @ApiProperty({ type: () => UserSummaryDTO }) user: UserSummaryDTO;
  @ApiProperty({ type: () => MembershipSummaryDTO, isArray: true })
  memberships: MembershipSummaryDTO[];
}
