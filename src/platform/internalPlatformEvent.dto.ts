import { ApiProperty } from '@nestjs/swagger';
import { IsISO8601, IsObject, IsOptional, IsString, IsUUID, Matches, MaxLength } from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

// Matches KFEventEmitterV2's permissive regex: 2–3 dotted lowercase segments.
const EVENT_NAME_REGEX = /^[a-z][a-z_]*(?:\.[a-z][a-z_]*){1,2}$/;

export class InternalPlatformEventPostBodyDTO {
  @ApiProperty({
    description: 'Dotted event name. Must be prefixed with the source service namespace (e.g., "token.budget.exceeded", "eval.run.completed").',
    example: 'token.budget.exceeded',
  })
  @IsString()
  @Matches(EVENT_NAME_REGEX, { message: 'eventName must match <feature>.<action> or <feature>.<subject>.<action>' })
  @MaxLength(128)
  eventName!: string;

  @ApiProperty({ type: String, format: 'uuid', nullable: true, required: false })
  @IsOptional()
  @IsUUID()
  organizationId?: string | null;

  @ApiProperty({ type: String, format: 'uuid', nullable: true, required: false })
  @IsOptional()
  @IsUUID()
  actorUserId?: string | null;

  @ApiProperty({ type: Object, description: 'Pre-redaction payload, ≤ 64 KB serialized.' })
  @IsObject()
  @MaxJsonSize(64 * 1024)
  payload!: Record<string, unknown>;

  @ApiProperty({ type: String, format: 'date-time', description: 'When the event occurred. Must be within ±5min of svc clock.' })
  @IsISO8601()
  occurredAt!: string;
}
