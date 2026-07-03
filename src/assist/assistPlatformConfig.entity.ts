import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUrl, Length, MaxLength } from 'class-validator';
import { Column, Entity } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

@Entity('assist_platform_configs')
export class AssistPlatformConfig {
  @ApiProperty({
    description: 'Primary key.',
    example: 'aaaaaaaa-1111-2222-3333-444444444444',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  assistPlatformConfigId!: string;

  @ApiProperty({
    description: 'LLM provider for the platform-default Assist configuration.',
    enum: AssistProviderENUM,
    enumName: 'AssistProviderENUM',
    example: AssistProviderENUM.ANTHROPIC,
  })
  // DTO-ARCH-007: shared Postgres enum type — see the comment on
  // AssistOrgConfig.provider (assistOrgConfig.entity.ts) for the full
  // rationale. Migration: svc 1780235892000-ConsolidateAssistProviderEnum.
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
    description: 'Vault path for the platform API key. Never echoed in any response.',
    example: 'vault://platform/assist/anthropic',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  apiKeyVaultPath!: string | null;

  @ApiPropertyOptional({
    description: 'Provider base URL override (used by Ollama). Null falls back to provider default.',
    example: 'http://localhost:11434',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  baseUrl!: string | null;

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

export class UpdateAssistPlatformConfigDTO {
  @ApiPropertyOptional({
    description: 'LLM provider.',
    enum: AssistProviderENUM,
    enumName: 'AssistProviderENUM',
    example: AssistProviderENUM.ANTHROPIC,
  })
  @IsOptional()
  @IsEnum(AssistProviderENUM)
  provider?: AssistProviderENUM;

  @ApiPropertyOptional({
    description: 'Curated model id from /admin/assist-config/models.',
    example: 'claude-opus-4-7',
    type: String,
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  modelId?: string;

  @ApiPropertyOptional({
    description: 'Plaintext API key. Sent only when rotating; encrypted at rest in Vault.',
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
  // Mirrors UpdateAssistOrgConfigDTO.baseUrl: shape-level URL validation only.
  // require_tld:false permits bare hosts (Ollama is often self-hosted). The
  // real SSRF defense is the runtime assertPublicUrlAsync(baseUrl) guard in svc.
  @IsUrl({ require_protocol: true, protocols: ['http', 'https'], require_tld: false })
  baseUrl?: string;
}

export class AssistPlatformConfigViewDTO {
  @ApiPropertyOptional({
    description: 'Resolved provider (null when no platform config row exists yet).',
    enum: AssistProviderENUM,
    enumName: 'AssistProviderENUM',
    example: AssistProviderENUM.ANTHROPIC,
    nullable: true,
  })
  provider!: AssistProviderENUM | null;

  @ApiPropertyOptional({
    description: 'Resolved model id.',
    example: 'claude-opus-4-7',
    type: String,
    nullable: true,
  })
  modelId!: string | null;

  @ApiProperty({
    description: 'True when a platform-level API key is configured. The key itself is never returned.',
    example: true,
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
    description: 'Resolved base URL (Ollama).',
    example: 'http://localhost:11434',
    type: String,
    nullable: true,
  })
  baseUrl!: string | null;
}
