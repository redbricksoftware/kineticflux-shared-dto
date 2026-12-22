import { IsBoolean, IsIn, IsInt, IsObject, IsOptional, IsString, MaxLength, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';

export const TERMINAL_STATUSES = [
  RunStatusENUM.SUCCEEDED,
  RunStatusENUM.FAILED,
  RunStatusENUM.TIMED_OUT,
  RunStatusENUM.CANCELLED,
] as const;

/** Structured error payload carried on a terminal run status. */
export class RunErrorDto {
  @ApiProperty({ description: 'Machine-readable error type (e.g. COMPONENT_ERROR, TIMEOUT).', type: String })
  @IsString()
  type!: string;

  @ApiProperty({ description: 'Human-readable error message.', type: String })
  @IsString()
  message!: string;

  // DTO-SEC-011: `stack` lands in FlowRun.error, which is served to external
  // webhook status pollers (WebhookRunStatusResponseDTO.error pass-through). The
  // agent MUST run the same stackRedactor as PostRunTerminalDTO (strip absolute
  // paths / interpolated secrets) BEFORE POSTing — this DTO does not redact for
  // it. Capped so an unbounded stack cannot bloat the error jsonb.
  @ApiPropertyOptional({ description: 'Pre-redacted stack trace, if available (max 8192 chars).', type: String })
  @IsOptional()
  @IsString()
  @MaxLength(8192)
  stack?: string;
}

export class RunTerminalDto {
  @IsIn([...TERMINAL_STATUSES])
  @ApiProperty({ enum: TERMINAL_STATUSES })
  status!: (typeof TERMINAL_STATUSES)[number];

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional()
  result?: unknown;

  @IsOptional()
  @ValidateNested()
  @Type(() => RunErrorDto)
  @ApiPropertyOptional({ type: () => RunErrorDto })
  error?: RunErrorDto;

  @ApiPropertyOptional({
    type: Boolean,
    description:
      'May the whole run be started again after this failure? svc starts it from the first step, so this is false as soon as a step has written something, or may have. ' +
      'An agent that does not send it (older than 2026-12) can not say, and its run is not repeated.',
  })
  @IsOptional()
  @IsBoolean()
  retryable?: boolean;

  @ApiPropertyOptional({
    type: Number,
    description:
      'The attempt that this report is about, from the run snapshot. An agent sends a report again when it got no answer; by then a later attempt may have begun, which the report must not end. Not sent by agents older than 2026-12.',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  attempt?: number;
}
