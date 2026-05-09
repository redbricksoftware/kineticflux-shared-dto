import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsObject, IsOptional, IsString, Length, Max, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { SignatureStrategyENUM, TriggerKindENUM } from '../shared/enums/trigger.enum';

/**
 * Create-time DTO. The signing secret is generated server-side (32 random
 * bytes hex), persisted to a SecretRef, and returned plaintext **once** in
 * the response — same contract as langflow's per-flow API key reveal.
 */
export class WebhookTriggerConfigDTO {
  @ApiPropertyOptional({ enum: SignatureStrategyENUM, default: SignatureStrategyENUM.HMAC_SHA256 })
  @IsOptional()
  @IsEnum(SignatureStrategyENUM)
  signatureStrategy?: SignatureStrategyENUM;

  @ApiPropertyOptional({ description: 'HTTP header carrying the signature value', default: 'X-Kf-Signature' })
  @IsOptional()
  @IsString()
  @Length(1, 64)
  signatureHeader?: string;

  @ApiPropertyOptional({ description: 'HTTP header carrying the request timestamp; null disables replay check', default: 'X-Kf-Timestamp', nullable: true })
  @IsOptional()
  @IsString()
  @Length(1, 64)
  timestampHeader?: string | null;

  @ApiPropertyOptional({ description: 'Replay window in seconds', default: 300 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(86400)
  replayWindowSeconds?: number;

  @ApiPropertyOptional({ description: 'Maximum body size in bytes', default: 1_048_576 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10 * 1_048_576)
  maxBodyBytes?: number;

  @ApiPropertyOptional({ description: 'Vendor tag (generic | adp | ...)', default: 'generic' })
  @IsOptional()
  @IsString()
  @Length(1, 32)
  vendor?: string;

  @ApiPropertyOptional({ description: 'Capture parsed body into the audit row (Phase 3 feature flag)', default: false })
  @IsOptional()
  @IsBoolean()
  captureBody?: boolean;
}

export class CreateTriggerDTO {
  @ApiProperty({ description: 'In-flow vertex id (matches node.id in Flow.data)' })
  @IsString()
  @Length(1, 128)
  vertexId: string;

  @ApiPropertyOptional({ description: 'Human-friendly label' })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiProperty({ enum: TriggerKindENUM })
  @IsEnum(TriggerKindENUM)
  kind: TriggerKindENUM;

  @ApiPropertyOptional({ description: 'Whether the trigger is active (defaults true)' })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiPropertyOptional({ description: 'Webhook-trigger config (only when kind === WEBHOOK)', type: WebhookTriggerConfigDTO })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => WebhookTriggerConfigDTO)
  config?: WebhookTriggerConfigDTO;
}

export class UpdateTriggerDTO {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiPropertyOptional({ type: WebhookTriggerConfigDTO })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => WebhookTriggerConfigDTO)
  config?: WebhookTriggerConfigDTO;

  @ApiPropertyOptional({ description: 'When true, generate a new signing secret and rotate the SecretRef' })
  @IsOptional()
  @IsBoolean()
  rotateSecret?: boolean;
}

/**
 * Response shape for `POST /organizations/:orgId/flows/:flowId/triggers` and
 * for `PATCH ... { rotateSecret: true }`. The `signingSecret` field is the
 * **only** time we return plaintext — clients must capture it immediately.
 */
export class TriggerWithSecretDTO {
  @ApiProperty()
  triggerId: string;

  @ApiProperty()
  organizationId: string;

  @ApiProperty()
  flowId: string;

  @ApiProperty()
  vertexId: string;

  @ApiProperty({ enum: TriggerKindENUM })
  kind: TriggerKindENUM;

  @ApiProperty({ nullable: true })
  name: string | null;

  @ApiProperty()
  enabled: boolean;

  @ApiProperty({ description: 'Stored config JSON' })
  config: Record<string, unknown>;

  @ApiProperty({ nullable: true })
  signingSecretRefId: string | null;

  @ApiProperty({
    nullable: true,
    description: 'Plaintext signing secret. Returned ONCE on create or rotation; never on subsequent reads.',
  })
  signingSecret: string | null;
}
