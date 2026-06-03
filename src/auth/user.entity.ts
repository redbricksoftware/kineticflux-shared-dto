import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Column, Entity, Generated, Index, OneToMany, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RoleMembership } from './roleMembership.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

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
  // Unique (H12): the login identifier must be unique across users. Was a
  // non-unique @Index, which allowed duplicate-account races on signup.
  @Index({ unique: true })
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
  @Exclude()
  @ApiHideProperty()
  @Column({ nullable: true })
  hashedPassword?: string;

  @Exclude()
  @ApiHideProperty()
  @Column({ nullable: false })
  @Generated('uuid')
  verificationCode: string;

  // Sensitive — never serialized in responses.
  @Exclude()
  @ApiHideProperty()
  @Column({ type: 'timestamptz', nullable: true })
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
  // H2: created as a UNIQUE PARTIAL index in the migration —
  // ix_users_google_user_id ON users ("googleUserId") WHERE "googleUserId" IS NOT NULL.
  // Unique prevents two accounts linking the same Google identity; partial skips
  // the many NULL rows. TypeORM decorators can't express the partial WHERE.
  @Column({ nullable: true })
  googleUserId?: string;

  @ApiPropertyOptional({
    description: 'Linked Apple ID subject.',
    example: '001234.abcdef1234567890.0123',
    type: String,
  })
  // H2: UNIQUE PARTIAL index in the migration —
  // ix_users_apple_user_id ON users ("appleUserId") WHERE "appleUserId" IS NOT NULL.
  @Column({ nullable: true })
  appleUserId?: string;

  @ApiPropertyOptional({
    description: 'Linked Facebook account subject ID.',
    example: '10218409123456789',
    type: String,
  })
  // H2: UNIQUE PARTIAL index in the migration —
  // ix_users_facebook_user_id ON users ("facebookUserId") WHERE "facebookUserId" IS NOT NULL.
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
  @Exclude()
  @ApiHideProperty()
  @Column({ type: 'text', nullable: true })
  passwordResetCodeHash?: string | null;

  // Sensitive — never serialized in responses.
  @Exclude()
  @ApiHideProperty()
  @Column({ type: 'timestamptz', nullable: true })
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
  roleMemberships: Relation<RoleMembership[]>;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
