import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsNumberString, IsObject, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

/**
 * Admin-scoped flow-compute time-debit POST — the wire contract for
 * `POST /v1/admin/flow-compute` on token-svc, called by svc when a flow run
 * reaches a terminal state.
 *
 * Mirrors PostAdminUsageDTO's shape conventions: admin auth carries no implicit
 * org, so `orgId` travels in the BODY; bigint-domain quantities travel as
 * `@IsNumberString` strings (`no_symbols: true` rejects a leading `-`, which is
 * how "duration must be >= 0" is enforced without a second decorator).
 *
 * Idempotency is keyed on (orgId, idempotencyKey) by token-svc's partial unique
 * index; svc passes the flowRunId so a replayed terminal event — or the sweep
 * racing the live listener — is a no-op rather than a double charge.
 */
export class PostAdminFlowComputeDTO {
  @ApiProperty({ description: 'Target organization id; required because admin auth has no implicit org.', type: String, format: 'uuid' })
  @IsUUID()
  orgId!: string;

  @ApiProperty({ description: 'The flow run being charged.', type: String, format: 'uuid' })
  @IsUUID()
  flowRunId!: string;

  @ApiProperty({ description: 'Billable wall-clock run duration in integer milliseconds (BIGINT-safe string, non-negative).', type: String, example: '900000' })
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  durationMs!: string;

  @ApiProperty({ description: 'When the run reached its terminal state (ISO 8601).', type: String, format: 'date-time', example: '2026-08-01T00:00:00.000Z' })
  @IsDateString()
  occurredAt!: string;

  @ApiPropertyOptional({ description: 'Caller-supplied idempotency key; svc passes the flowRunId.', type: String, maxLength: 200 })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  idempotencyKey?: string;

  @ApiPropertyOptional({ description: 'Free-form metadata; persisted verbatim.', type: 'object', additionalProperties: true })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

/** Response of `POST /v1/admin/flow-compute`. */
export class FlowComputeEventDTO {
  @ApiProperty({ description: 'Flow-compute event id.', type: String, format: 'uuid' })
  id!: string;

  @ApiProperty({ description: 'Credits charged in micro-credits (1 credit = 1_000_000); BIGINT-safe string.', type: String, example: '1000000' })
  creditsChargedMicro!: string;

  @ApiProperty({
    description: 'True when this POST hit the idempotency conflict and returned the pre-existing event instead of inserting (no second charge).',
    type: Boolean,
  })
  replayed!: boolean;
}
