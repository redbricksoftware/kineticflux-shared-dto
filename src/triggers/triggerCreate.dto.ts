import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEnum, IsIn, IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Length, Matches, Max, Min, Validate, ValidateIf, ValidateNested, ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Type } from 'class-transformer';
import { SessionKeyStrategyENUM } from '../shared/enums/conversation.enum.js';
import { SignatureStrategyENUM, TriggerKindENUM } from '../shared/enums/trigger.enum.js';
import { SCHEDULE_FREQUENCY_VALUES, type ScheduleFrequency } from './scheduleTriggerConfig.js';

/**
 * Create-time DTO. The signing secret is generated server-side (32 random
 * bytes hex), persisted to a SecretRef, and returned plaintext **once** in
 * the response — same contract as langflow's per-flow API key reveal.
 */
export class WebhookTriggerConfigDTO {
  @ApiPropertyOptional({
    description: 'Signature verification strategy applied to ingress requests.',
    enum: SignatureStrategyENUM,
    enumName: 'SignatureStrategyENUM',
    default: SignatureStrategyENUM.API_KEY,
  })
  @IsOptional()
  @IsEnum(SignatureStrategyENUM)
  signatureStrategy?: SignatureStrategyENUM;

  @ApiPropertyOptional({
    description: 'HTTP header carrying the signature value.',
    example: 'X-Api-Key',
    type: String,
    default: 'X-Api-Key',
  })
  @IsOptional()
  @IsString()
  @Length(1, 64)
  signatureHeader?: string;

  @ApiPropertyOptional({
    description: 'HTTP header carrying the request timestamp; null disables replay check.',
    example: null,
    type: String,
    default: null,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @Length(1, 64)
  timestampHeader?: string | null;

  @ApiPropertyOptional({
    description: 'Replay window in seconds.',
    example: 300,
    type: Number,
    default: 300,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(86400)
  replayWindowSeconds?: number;

  @ApiPropertyOptional({
    description: 'Maximum body size in bytes.',
    example: 1048576,
    type: Number,
    default: 1_048_576,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10 * 1_048_576)
  maxBodyBytes?: number;

  @ApiPropertyOptional({
    description: 'Vendor tag (generic | adp | ...).',
    example: 'generic',
    type: String,
    default: 'generic',
  })
  @IsOptional()
  @IsString()
  @Length(1, 32)
  vendor?: string;

  @ApiPropertyOptional({
    description: 'Phase-2 ADP event-type filter (friendly labels, e.g. "New Hire"). Ignored when vendor !== "adp".',
    type: [String],
    example: ['New Hire'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  eventTypes?: string[];

  @ApiPropertyOptional({
    description: 'Capture parsed body into the audit row (Phase 3 feature flag).',
    example: false,
    type: Boolean,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  captureBody?: boolean;

  // Chat-trigger session scoping. WHITELISTED ON PURPOSE, unlike `componentId`:
  // that field identifies WHICH connector trigger a row is and must stay
  // server-derived, whereas this one is the author's own choice of how far
  // conversation memory reaches — the same class of user-authored filter as
  // `eventTypes`. `@IsEnum` is what stops a value the ingress cannot evaluate
  // (the removed CUSTOM, or a typo) from ever reaching storage.
  @ApiPropertyOptional({
    description: 'Chat-trigger session scoping (slack.slack_chat_trigger). Omit for THREAD, the default.',
    enum: SessionKeyStrategyENUM,
    enumName: 'SessionKeyStrategyENUM',
    default: SessionKeyStrategyENUM.THREAD,
  })
  @IsOptional()
  @IsEnum(SessionKeyStrategyENUM)
  sessionKeyStrategy?: SessionKeyStrategyENUM;
}

// shared-dto-13-F1: 5-part standard (vixie) cron pattern. Each field is a
// comma-separated list of segments; a segment is `*` or a value or a value
// range, each optionally followed by a `/step`.
//   value   = a number OR a 3-letter name token (MON, JAN, ...)
//   segment = (* | value | value-value)(/step)?
// DTO-BUG-022: the old pattern accepted only `* | */n | n | n-m | n,m` — it
// 400-rejected legitimate vendor crons like `0 9-17/2 * * MON-FRI` (range-with-
// step and weekday/month names). This grammar accepts them; full SEMANTIC
// validation (e.g. "day 99", `MON` in the minutes field) is still deferred to
// the runtime cron library.
// DTO-SEC-024: the step is `[1-9]\d*` (never zero), so a divide-by-zero `*/0`
// — which throws in common cron parsers — is rejected here at the DTO layer
// rather than reaching the scheduler.
const CRON_VALUE = String.raw`(?:\d+|[A-Za-z]{3})`;
const CRON_SEGMENT = String.raw`(?:\*|${CRON_VALUE}(?:-${CRON_VALUE})?)(?:\/[1-9]\d*)?`;
const CRON_FIELD = String.raw`(?:${CRON_SEGMENT}(?:,${CRON_SEGMENT})*)`;
const CRON_REGEX = new RegExp(`^${CRON_FIELD} ${CRON_FIELD} ${CRON_FIELD} ${CRON_FIELD} ${CRON_FIELD}$`);

/**
 * shared-dto-13-F1: Validate that a timezone string is accepted by the runtime's
 * IANA timezone database.
 *
 * Uses an `Intl.DateTimeFormat` construction probe rather than
 * `Intl.supportedValuesOf('timeZone')`. The enumeration API omits well-known
 * IANA link aliases — 'UTC', 'GMT', 'Etc/UTC', etc. — on Node 22+, so a
 * set-membership check would reject the field's documented default ('UTC').
 * `Intl.DateTimeFormat` accepts all canonical zones AND all valid link aliases
 * and throws a `RangeError` for anything the engine does not recognise, making
 * it the correct runtime gate.
 */
@ValidatorConstraint({ name: 'isIanaTimezone', async: false })
class IsIanaTimezoneConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, _args: ValidationArguments): boolean {
    if (typeof value !== 'string' || value.length === 0) return false;
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: value });
      return true;
    } catch {
      return false; // RangeError: invalid time zone
    }
  }
  defaultMessage(_args: ValidationArguments): string {
    return 'timezone must be a valid IANA timezone name (e.g. "America/New_York", "UTC")';
  }
}

const SCHEDULE_WEEKDAY_VALUES = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;

export class ScheduleSpecDTO {
  @ApiProperty({ enum: SCHEDULE_FREQUENCY_VALUES })
  @IsIn(SCHEDULE_FREQUENCY_VALUES)
  frequency!: ScheduleFrequency;

  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional() @IsInt() @Min(1) @Max(1000)
  interval?: number;

  @ApiPropertyOptional({ type: String, example: '09:00' })
  @IsOptional() @IsString() @Matches(/^\d{1,2}:\d{2}$/)
  atTime?: string;

  @ApiPropertyOptional({ type: [String], enum: SCHEDULE_WEEKDAY_VALUES, isArray: true, example: ['MON', 'TUE'] })
  @IsOptional() @IsArray() @IsIn(SCHEDULE_WEEKDAY_VALUES, { each: true })
  daysOfWeek?: string[];

  @ApiPropertyOptional({ type: Number, example: 1 })
  @IsOptional() @IsInt() @Min(1) @Max(31)
  dayOfMonth?: number;
}

export class ScheduleTriggerConfigDTO {
  @ApiPropertyOptional({ enum: ['structured', 'cron'], default: 'structured' })
  @IsOptional() @IsIn(['structured', 'cron'])
  mode?: 'structured' | 'cron';

  @ApiPropertyOptional({ type: ScheduleSpecDTO })
  @IsOptional() @IsObject() @ValidateNested() @Type(() => ScheduleSpecDTO)
  spec?: ScheduleSpecDTO;

  // shared-dto-13-F1: cron is required (non-empty) when mode === 'cron', and must
  // match the 5-part standard cron format. @IsOptional() still applies when mode
  // !== 'cron' so the field can be omitted for structured schedules.
  @ApiPropertyOptional({ type: String, example: '0 9 * * *', description: 'Raw cron (power-user escape hatch). Required when mode === cron.' })
  @ValidateIf((o: ScheduleTriggerConfigDTO) => o.mode === 'cron')
  @IsNotEmpty({ message: 'cron is required when mode is cron' })
  @IsString()
  @Length(1, 256)
  @Matches(CRON_REGEX, { message: 'cron must be a valid 5-part cron expression (e.g. "0 9 * * *")' })
  cron?: string;

  // shared-dto-13-F1: timezone must be a recognized IANA timezone name.
  @ApiPropertyOptional({ type: String, example: 'America/New_York', default: 'UTC' })
  @IsOptional()
  @Validate(IsIanaTimezoneConstraint)
  timezone?: string;

  @ApiPropertyOptional({ enum: ['SKIP', 'ALLOW'], default: 'SKIP' })
  @IsOptional() @IsIn(['SKIP', 'ALLOW'])
  overlapPolicy?: 'SKIP' | 'ALLOW';

  @ApiPropertyOptional({ enum: ['HIGH', 'DEFAULT', 'LOW'] })
  @IsOptional() @IsIn(['HIGH', 'DEFAULT', 'LOW'])
  priorityTier?: 'HIGH' | 'DEFAULT' | 'LOW';
}

export class CreateTriggerDTO {
  @ApiProperty({
    description: 'In-flow vertex id (matches node.id in Flow.data).',
    example: 'node-webhook-1',
    type: String,
  })
  @IsString()
  @Length(1, 128)
  vertexId!: string;

  @ApiPropertyOptional({
    description: 'Human-friendly label.',
    example: 'Stripe charge.succeeded',
    type: String,
  })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiProperty({
    description: 'Trigger kind discriminator.',
    enum: TriggerKindENUM,
    enumName: 'TriggerKindENUM',
  })
  @IsEnum(TriggerKindENUM)
  kind!: TriggerKindENUM;

  @ApiPropertyOptional({
    description: 'Whether the trigger is active (defaults true).',
    example: true,
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiPropertyOptional({
    description: 'Webhook-trigger config (only when kind === WEBHOOK).',
    type: WebhookTriggerConfigDTO,
  })
  @ValidateIf((o: CreateTriggerDTO) => o.kind === TriggerKindENUM.WEBHOOK)
  @IsNotEmpty()
  @IsObject()
  @ValidateNested()
  @Type(() => WebhookTriggerConfigDTO)
  config?: WebhookTriggerConfigDTO;

  @ApiPropertyOptional({ description: 'Schedule config (kind === SCHEDULE).', type: ScheduleTriggerConfigDTO })
  @ValidateIf((o: CreateTriggerDTO) => o.kind === TriggerKindENUM.SCHEDULE)
  @IsNotEmpty() @IsObject() @ValidateNested() @Type(() => ScheduleTriggerConfigDTO)
  scheduleConfig?: ScheduleTriggerConfigDTO;
}

export class UpdateTriggerDTO {
  @ApiPropertyOptional({
    description: 'Human-friendly label.',
    example: 'Stripe charge.succeeded',
    type: String,
  })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  name?: string;

  @ApiPropertyOptional({
    description: 'Whether the trigger is active.',
    example: true,
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiPropertyOptional({
    description: 'Webhook-trigger config patch (only when kind === WEBHOOK).',
    type: WebhookTriggerConfigDTO,
  })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => WebhookTriggerConfigDTO)
  config?: WebhookTriggerConfigDTO;

  @ApiPropertyOptional({
    description: 'When true, generate a new signing secret and rotate the SecretRef.',
    example: false,
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  rotateSecret?: boolean;

  @ApiPropertyOptional({
    description: 'When true, generate a new polling key and rotate its SecretRef. Independent of `rotateSecret` — both may be true in the same call.',
    example: false,
    type: Boolean,
  })
  @IsBoolean()
  @IsOptional()
  rotatePollingSecret?: boolean;

  @ApiPropertyOptional({ description: 'Schedule config patch (kind === SCHEDULE).', type: ScheduleTriggerConfigDTO })
  @IsOptional() @IsObject() @ValidateNested() @Type(() => ScheduleTriggerConfigDTO)
  scheduleConfig?: ScheduleTriggerConfigDTO;
}

/**
 * Response shape for `POST /organizations/:orgId/flows/:flowId/triggers` and
 * for `PATCH ... { rotateSecret: true }`. The `signingSecret` field is the
 * **only** time we return plaintext — clients must capture it immediately.
 */
export class TriggerWithSecretDTO {
  @ApiProperty({
    description: 'Trigger primary key.',
    example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
    type: String,
    format: 'uuid',
  })
  triggerId!: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  organizationId!: string;

  @ApiProperty({
    description: 'Owning flow id.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  flowId!: string;

  @ApiProperty({
    description: 'In-flow vertex id this trigger materializes.',
    example: 'node-webhook-1',
    type: String,
  })
  vertexId!: string;

  @ApiProperty({
    description: 'Trigger kind discriminator.',
    enum: TriggerKindENUM,
    enumName: 'TriggerKindENUM',
  })
  kind!: TriggerKindENUM;

  @ApiProperty({
    description: 'Human-friendly label, or null when unset.',
    example: 'Stripe charge.succeeded',
    type: String,
    nullable: true,
  })
  name!: string | null;

  @ApiProperty({
    description: 'Whether the trigger is active.',
    example: true,
    type: Boolean,
  })
  enabled!: boolean;

  @ApiProperty({
    description: 'Stored config JSON (kind-specific).',
    type: 'object',
    additionalProperties: true,
  })
  config!: Record<string, unknown>;

  @ApiProperty({
    description: 'SecretRef id holding the signing secret; null when strategy is NONE.',
    example: '33333333-3333-3333-3333-333333333333',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  signingSecretRefId!: string | null;

  @ApiProperty({
    description:
      'Plaintext signing secret. Returned ONCE on create or rotation; never on subsequent reads.',
    example: 'whsec_4f1a3b2c1d0e9f8a7b6c5d4e3f2a1b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6',
    type: String,
    nullable: true,
  })
  signingSecret!: string | null;

  @ApiPropertyOptional({
    description: 'Plaintext polling API key. Returned ONCE on create or after `rotatePollingSecret`; never on subsequent reads.',
    example: '7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a',
    type: String,
    nullable: true,
  })
  pollingSecret!: string | null;

  @ApiPropertyOptional({
    description: 'SecretRef id holding the polling key; null when the trigger has no polling credential.',
    example: '7c2a8e1f-9b3d-4e5f-8a1c-2d3e4f5a6b7c',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  pollingSecretRefId!: string | null;
}
