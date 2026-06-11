import { ApiProperty } from '@nestjs/swagger';
import { IsISO8601, IsObject, IsOptional, IsString, IsUUID, Matches, MaxLength } from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

// shared-dto-08-F2: The old regex /^[a-z][a-z_]*(?:\.[a-z][a-z_]*){1,2}$/ rejected
// camelCase segments, but the real KFEventEmitterV2 event names are camelCase:
// flow.hardDeleted, connectorInstance.created, run.timedOut, user.platformRole.granted,
// platform.externalOrgId.updated, etc. Updated to allow [A-Za-z0-9_] within segments
// (lowercase leading char per convention) so svc's actual emitted names all pass.
const EVENT_NAME_REGEX = /^[a-z][A-Za-z0-9_]*(?:\.[a-z][A-Za-z0-9_]*){1,2}$/;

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
