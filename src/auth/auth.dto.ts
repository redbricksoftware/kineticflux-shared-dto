import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsObject, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { PermissionENUM } from '../shared/enums/permission.enum.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

export class LoginDTO {
  @ApiProperty({
    description: 'Email address used as the user identifier.',
    example: 'jane@acme.com',
    type: String,
    format: 'email',
  })
  @IsEmail()
  emailOrUserName!: string;

  @ApiProperty({
    description: 'Plaintext password.',
    example: 'correct-horse-battery-staple',
    type: String,
  })
  @IsString()
  @MinLength(1)
  password!: string;
}

export class RefreshTokenRequestDTO {
  @ApiProperty({
    description: 'The opaque refresh token issued at login. Normally read from the HttpOnly cookie; this DTO is only used by non-browser clients.',
    example: 'eyJhbGciOiJIUzI1NiJ9...',
    type: String,
  })
  @IsString()
  @MinLength(1)
  refreshToken!: string;
}

export class ChangePasswordDTO {
  @ApiProperty({
    description: "The user's current password.",
    example: 'old-password-123',
    type: String,
  })
  @IsString()
  @MinLength(1)
  oldPassword!: string;

  @ApiProperty({
    description: 'The new password (>= 12 chars). Strength is additionally gated server-side (zxcvbn score >= 3).',
    example: 'correct-horse-battery-staple',
    type: String,
    minLength: 12,
  })
  @IsString()
  @MinLength(12)
  @MaxLength(128)
  newPassword!: string;
}

export class PasswordResetRequestDTO {
  @ApiProperty({
    description: 'Email address used as the user identifier (same shape as LoginDTO).',
    example: 'jane@acme.com',
    type: String,
    format: 'email',
  })
  @IsEmail()
  emailOrUserName!: string;
}

export class PasswordResetConfirmDTO {
  @ApiProperty({
    description: 'Opaque reset token from the password-reset email (format: "<userId>.<uuid>"). Must be at least 8 non-whitespace characters.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e.abcd1234-5678-90ab-cdef-1234567890ab',
    type: String,
  })
  @IsString()
  @Matches(/^\S{8,}$/, { message: 'token must be a non-whitespace string of at least 8 characters' })
  token!: string;

  @ApiProperty({
    description: 'The new password (>= 12 chars). Strength is additionally gated server-side (zxcvbn score >= 3).',
    example: 'correct-horse-battery-staple',
    type: String,
    minLength: 12,
  })
  @IsString()
  @MinLength(12)
  @MaxLength(128)
  newPassword!: string;
}

export class UpdateProfileDTO {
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
    description: 'Preferred language code (e.g. "en").',
    example: 'en',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(5)
  preferredLanguage?: string;

  @ApiPropertyOptional({
    description: 'Preferred theme (e.g. "light"/"dark").',
    example: 'light',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(16)
  preferredTheme?: string;

  @ApiPropertyOptional({
    description: 'Notification preferences (free-form jsonb).',
    type: 'object',
    additionalProperties: true,
  })
  @IsObject()
  @IsOptional()
  @MaxJsonSize(16 * 1024)
  notificationPreferences?: Record<string, unknown>;
}

export class UserSummaryDTO {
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
    description: 'Whether the account can log in.',
    example: true,
    type: Boolean,
  })
  isAccountActive!: boolean;

  @ApiProperty({
    description: 'True while the user must change their (temporary) password before using the API.',
    example: false,
    type: Boolean,
  })
  mustChangePassword!: boolean;
}

export class LoginResponseDTO {
  @ApiProperty({
    description: 'Short-lived JWT access token. Send as `Authorization: Bearer <token>` for non-cookie clients.',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    type: String,
  })
  accessToken!: string;

  @ApiProperty({
    description: 'Authenticated user summary.',
    type: () => UserSummaryDTO,
  })
  user!: UserSummaryDTO;
}

export class UserPermissionEntryDTO {
  @ApiPropertyOptional({
    description: 'Organization scope for these permissions. Null = platform-level grant.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  organizationId!: string | null;

  @ApiProperty({
    enum: PermissionENUM,
    enumName: 'PermissionENUM',
    isArray: true,
    description: 'Permission codes granted within the scope (organizationId).',
  })
  permissions!: PermissionENUM[];
}

export class UserAccessResponseDTO {
  @ApiProperty({
    type: () => UserPermissionEntryDTO,
    isArray: true,
    description: 'One entry per scope (platform + each organization the user belongs to).',
  })
  userPermissions!: UserPermissionEntryDTO[];
}

export class MembershipSummaryDTO {
  @ApiProperty({
    description: 'Stable UUID for this role membership.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  roleMembershipId!: string;

  @ApiProperty({
    description: 'UUID of the granted role.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  roleId!: string;

  @ApiPropertyOptional({
    description: 'Organization the role applies to. Null = platform-level grant.',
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
}

export class ProfileResponseDTO {
  @ApiProperty({
    description: 'Authenticated user summary.',
    type: () => UserSummaryDTO,
  })
  user!: UserSummaryDTO;

  @ApiProperty({
    type: () => MembershipSummaryDTO,
    isArray: true,
    description: 'All role memberships for the user (platform + per-organization).',
  })
  memberships!: MembershipSummaryDTO[];
}
