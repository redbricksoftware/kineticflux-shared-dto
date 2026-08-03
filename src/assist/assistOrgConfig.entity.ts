import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, IsUrl, Length, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn, Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { AssistModeENUM } from '../shared/enums/assistMode.enum.js';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

@Entity('assist_org_configs')
export class AssistOrgConfig {
  @ApiProperty({
    description: 'Organization that owns this Assist config row (1:1 with Organization).',
    example: 'a0a0a0a0-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  @PrimaryColumn({ type: 'uuid' })
  organizationId!: string;

  @OneToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'LLM provider for this org-scoped Assist configuration.',
    enum: AssistProviderENUM,
    enumName: 'AssistProviderENUM',
    example: AssistProviderENUM.ANTHROPIC,
  })
  // DTO-ARCH-007: shared Postgres enum type across assist_org_configs,
  // assist_platform_configs, and assist_user_configs (svc-local entity) — same
  // TS enum, same fix class as the M3 comment on Organization.assistMode below.
  // Without an explicit enumName TypeORM mints a THIRD per-table type, so
  // extending AssistProviderENUM would need 3 separate ALTER TYPE statements
  // in lockstep. Migration: svc 1780235892000-ConsolidateAssistProviderEnum.
  @Column({ type: 'enum', enum: AssistProviderENUM, enumName: 'assist_provider_enum', nullable: false })
  provider!: AssistProviderENUM;

  @ApiProperty({
    description: 'Curated provider-specific model id.',
    example: 'claude-opus-4-7',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  modelId!: string;

  @ApiPropertyOptional({
    description: 'SecretRef id pointing at the encrypted API key in Vault. Null when mode=PLATFORM_KEY.',
    example: 'b1b1b1b1-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  apiKeySecretRefId!: string | null;

  @ApiPropertyOptional({
    description: 'Provider base URL override (used by Ollama). Null falls back to provider default.',
    example: 'http://localhost:11434',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  baseUrl!: string | null;

  @ApiPropertyOptional({
    description: 'Per-org override for the max self-driven test runs in an autonomous fix loop (1..10). Null = platform default (3).',
    example: 5,
    type: Number,
    nullable: true,
  })
  @Column({ type: 'int', nullable: true })
  autonomyMaxSelfDrivenRuns!: number | null;

  @ApiPropertyOptional({
    description: 'Per-org override for the max wall-clock (ms) of an autonomous fix loop (30000..300000). Null = platform default (120000).',
    example: 180000,
    type: Number,
    nullable: true,
  })
  @Column({ type: 'int', nullable: true })
  autonomyMaxLoopWallClockMs!: number | null;

  @ApiPropertyOptional({
    description: 'User who last updated this config.',
    example: 'c1c1c1c1-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  updatedByUserId!: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}

export class UpdateAssistOrgConfigDTO {
  /**
   * Requested mode transition. The value is not interpreted by the DTO itself —
   * the svc service layer owns the transition-matrix validation and side-effects
   * (e.g. key provisioning, scope changes). Invalid transitions are rejected at
   * the service layer, not here.
   */
  @ApiPropertyOptional({
    description: 'Mode transition; validated server-side per the transition matrix.',
    enum: AssistModeENUM,
    enumName: 'AssistModeENUM',
    example: AssistModeENUM.ORG_KEY,
  })
  @IsOptional()
  @IsEnum(AssistModeENUM)
  mode?: AssistModeENUM;

  @ApiPropertyOptional({
    description: 'Honored only when target mode is ORG_KEY.',
    enum: AssistProviderENUM,
    enumName: 'AssistProviderENUM',
    example: AssistProviderENUM.ANTHROPIC,
  })
  @IsOptional()
  @IsEnum(AssistProviderENUM)
  provider?: AssistProviderENUM;

  @ApiPropertyOptional({
    description: 'Curated model id; honored only when target mode is ORG_KEY.',
    example: 'claude-opus-4-7',
    type: String,
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  modelId?: string;

  @ApiPropertyOptional({
    description: 'Plaintext API key. Honored only when target mode is ORG_KEY. Encrypted at rest.',
    example: '<api-key-placeholder>',
    type: String,
    minLength: 1,
    maxLength: 1024,
  })
  @IsOptional()
  @IsString()
  @Length(1, 1024)
  apiKey?: string;

  @ApiPropertyOptional({
    description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.',
    example: 'http://localhost:11434',
    type: String,
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  @IsUrl({ require_protocol: true, protocols: ['http', 'https'], require_tld: false })
  baseUrl?: string;

  @ApiPropertyOptional({
    description: 'Max self-driven test runs in an autonomous fix loop (1..10). Omit to leave unchanged; send null to clear back to platform default.',
    example: 5,
    type: Number,
    minimum: 1,
    maximum: 10,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsInt()
  @Min(1)
  @Max(10)
  autonomyMaxSelfDrivenRuns?: number | null;

  @ApiPropertyOptional({
    description: 'Max wall-clock (ms) of an autonomous fix loop (30000..300000). Omit to leave unchanged; send null to clear back to platform default.',
    example: 180000,
    type: Number,
    minimum: 30000,
    maximum: 300000,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsInt()
  @Min(30000)
  @Max(300000)
  autonomyMaxLoopWallClockMs?: number | null;

  /**
   * SVC-SEC-094 — persisted on `Organization`, not on this row (see
   * `Organization.assistDisallowUserByoKey` for why). Patched through the same
   * org-config route because that is the surface an org admin already uses to
   * govern Assist, and it is the sibling policy to `mode`.
   */
  @ApiPropertyOptional({
    description: 'When true, personal (user-level) BYO Assist keys are ignored for this org; Assist always resolves against the org/platform key.',
    example: true,
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  disallowUserByoKey?: boolean;
}

export class AssistOrgConfigViewDTO {
  @ApiProperty({
    description: 'Effective Assist mode for this organization.',
    enum: AssistModeENUM,
    enumName: 'AssistModeENUM',
    example: AssistModeENUM.PLATFORM_KEY,
  })
  mode!: AssistModeENUM;

  @ApiPropertyOptional({
    description: 'Resolved provider (null when mode=DISABLED or no row exists).',
    enum: AssistProviderENUM,
    enumName: 'AssistProviderENUM',
    example: AssistProviderENUM.ANTHROPIC,
    nullable: true,
  })
  provider!: AssistProviderENUM | null;

  @ApiPropertyOptional({
    description: 'Resolved curated model id (null when mode=DISABLED).',
    example: 'claude-opus-4-7',
    type: String,
    nullable: true,
  })
  modelId!: string | null;

  @ApiProperty({
    description: 'True when an org-level API key is configured. The key itself is never returned.',
    example: false,
    type: Boolean,
  })
  hasApiKey!: boolean;

  @ApiPropertyOptional({
    description: 'ISO-8601 timestamp of the last config update.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  updatedAt!: string | null;

  @ApiPropertyOptional({
    description: 'Resolved base URL (Ollama). Null when not applicable.',
    example: 'http://localhost:11434',
    type: String,
    nullable: true,
  })
  baseUrl!: string | null;

  @ApiPropertyOptional({
    description: 'Per-org autonomous-fix max test runs (null = platform default).',
    example: 5,
    type: Number,
    nullable: true,
  })
  autonomyMaxSelfDrivenRuns!: number | null;

  @ApiPropertyOptional({
    description: 'Per-org autonomous-fix max loop wall-clock ms (null = platform default).',
    example: 180000,
    type: Number,
    nullable: true,
  })
  autonomyMaxLoopWallClockMs!: number | null;

  /** SVC-SEC-094 — read back from `Organization.assistDisallowUserByoKey`. */
  @ApiProperty({
    description: 'When true, personal (user-level) BYO Assist keys are ignored for this org.',
    example: false,
    type: Boolean,
  })
  disallowUserByoKey!: boolean;
}
