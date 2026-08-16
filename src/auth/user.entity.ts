import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Column, Entity, Generated, OneToMany, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RoleMembership } from './roleMembership.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

// ─── Serialization model: BLOCKLIST (default-expose) ────────────────────────
// The global ClassSerializerInterceptor serializes with default-expose, so EVERY
// field on this entity is emitted UNLESS it carries @Exclude(). Consequently every
// SENSITIVE column MUST carry @Exclude() (currently: hashedPassword, verificationCode,
// verificationCodeExpiry, passwordResetCodeHash, passwordResetCodeExpiresAt). This is
// deliberately NOT converted to a class-level @Exclude allowlist: User is DTO-gated —
// responses return UserSummaryDTO / ProfileResponseDTO, never the raw entity — and a
// class-level @Exclude would silently drop any safe field a developer forgets to
// @Expose from every direct serialization (a worse footgun). The blocklist is enforced
// by tests/auth/user.serialization.test.ts, which pins the FULL exposed/excluded key
// set: a new sensitive column added without @Exclude() (or a removed @Exclude()) reds
// that test instead of leaking into an API payload.
@Entity('users')
export class User {
  @ApiProperty({
    description: 'Stable UUID for this user.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  userId!: string;

  @ApiProperty({
    description: 'Email address used as the login identifier.',
    example: 'jane@acme.com',
    type: String,
    format: 'email',
  })
  // Unique (H12) + case-insensitive (H3): the login identifier is unique across
  // users, case-INSENSITIVELY — Jane@acme.com and jane@acme.com are the same
  // account (prevents duplicate-account signup races / login confusion).
  // Enforced by a FUNCTIONAL unique index `UQ_users_emailOrUserName` on
  // LOWER(emailOrUserName), created in migration
  // 1780235868000-CaseInsensitiveEmailUnique. TypeORM's @Index decorator can't
  // express a LOWER() expression index, so the unique lives in the migration,
  // not here. citext was evaluated and rejected: a gin_trgm_ops index can't be
  // built on citext, and an index on (citext::text) is NOT matched by the
  // platform free-text `emailOrUserName % $1` search (verified via EXPLAIN) —
  // it would leave that trgm index dead. Login/signup lookups query
  // LOWER(emailOrUserName) so they hit the functional unique (see user.service /
  // adminUser.service).
  @Column({ nullable: false })
  emailOrUserName!: string;

  @ApiProperty({
    description: 'Display name.',
    example: 'Jane Doe',
    type: String,
  })
  @Column({ nullable: false })
  name!: string;

  // Sensitive — never serialized in responses.
  @Exclude()
  @ApiHideProperty()
  @Column({ nullable: true })
  hashedPassword?: string;

  @Exclude()
  @ApiHideProperty()
  @Column({ nullable: false })
  @Generated('uuid')
  verificationCode!: string;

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
  userVerified!: boolean;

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
  tokenVersion!: number;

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
  isAccountActive!: boolean;

  @ApiProperty({
    description: 'True while the user must change their (temporary) password before using the API. Set on admin-create; cleared by change-password and password-reset.',
    example: false,
    type: Boolean,
  })
  @Column({ type: 'boolean', nullable: false, default: false })
  mustChangePassword!: boolean;

  @OneToMany(() => RoleMembership, (entity) => entity.user)
  roleMemberships!: Relation<RoleMembership[]>;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
