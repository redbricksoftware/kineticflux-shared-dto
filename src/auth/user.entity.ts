import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Generated, Index, OneToMany } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators';
import { RoleMembership } from './roleMembership.entity';
import { StandardFields } from '../shared/models/standardField.entity';

@Entity('users')
export class User {
  @ApiProperty({
    description: 'Stable UUID for this user.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  userId: string;

  @ApiProperty({
    description: 'Email address used as the login identifier.',
    example: 'jane@acme.com',
    type: String,
    format: 'email',
  })
  @Index()
  @Column({ nullable: false })
  emailOrUserName: string;

  @ApiProperty({
    description: 'Display name.',
    example: 'Jane Doe',
    type: String,
  })
  @Column({ nullable: false })
  name: string;

  // Sensitive — never serialized in responses.
  @ApiHideProperty()
  @Column({ nullable: true })
  hashedPassword?: string;

  @ApiProperty({
    description: 'Opaque verification code (UUID) used for email verification.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
  })
  @Column({ nullable: false })
  @Generated('uuid')
  verificationCode: string;

  @ApiPropertyOptional({
    description: 'Expiry timestamp for the verification code.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamp', nullable: true })
  verificationCodeExpiry?: Date;

  @ApiProperty({
    description: 'Whether the user has verified their email.',
    example: true,
    type: Boolean,
  })
  @Column({ type: 'boolean', nullable: false, default: false })
  userVerified: boolean;

  @ApiPropertyOptional({
    description: 'Linked Google account subject ID.',
    example: '110248495614130842360',
    type: String,
  })
  @Column({ nullable: true })
  googleUserId?: string;

  @ApiPropertyOptional({
    description: 'Linked Apple ID subject.',
    example: '001234.abcdef1234567890.0123',
    type: String,
  })
  @Column({ nullable: true })
  appleUserId?: string;

  @ApiPropertyOptional({
    description: 'Linked Facebook account subject ID.',
    example: '10218409123456789',
    type: String,
  })
  @Column({ nullable: true })
  facebookUserId?: string;

  @ApiProperty({
    description: 'Bumped on logout-everywhere or password change. Tokens with an older version are rejected.',
    example: 0,
    type: Number,
  })
  @Column({ type: 'int', nullable: false, default: 0 })
  tokenVersion: number;

  // Sensitive — never serialized in responses.
  @ApiHideProperty()
  @Column({ type: 'text', nullable: true })
  passwordResetCodeHash?: string | null;

  @ApiPropertyOptional({
    description: 'Expiry timestamp for the password reset code.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamp', nullable: true })
  passwordResetCodeExpiresAt?: Date | null;

  @ApiPropertyOptional({
    description: 'Preferred UI language code.',
    example: 'en',
    type: String,
  })
  @Column({ type: 'varchar', length: 5, nullable: true })
  preferredLanguage?: string;

  @ApiPropertyOptional({
    description: 'Preferred UI theme.',
    example: 'light',
    type: String,
  })
  @Column({ type: 'varchar', length: 16, nullable: true })
  preferredTheme?: string;

  @ApiPropertyOptional({
    description: 'Free-form notification preferences (jsonb).',
    type: 'object',
    additionalProperties: true,
  })
  @Column({ type: 'jsonb', nullable: true })
  notificationPreferences?: Record<string, unknown>;

  @ApiProperty({
    description: 'Whether the account can log in.',
    example: true,
    type: Boolean,
  })
  @Column({ type: 'boolean', default: true })
  isAccountActive: boolean;

  @OneToMany(() => RoleMembership, (entity) => entity.user)
  roleMemberships: RoleMembership[];

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
