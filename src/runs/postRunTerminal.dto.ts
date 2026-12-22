import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsIn,
  IsISO8601,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  ValidateIf,
} from 'class-validator';

/**
 * The terminal status strings the runner POSTs. 1:1 with `RunStatusENUM`
 * terminal values but typed as a string-union to keep this DTO consumable by
 * the runner without pulling in the broader enum.
 */
export type TerminalStatusString = 'FAILED' | 'SUCCEEDED' | 'TIMED_OUT' | 'CANCELLED';

export const TERMINAL_STATUS_VALUES: readonly TerminalStatusString[] = [
  'FAILED',
  'SUCCEEDED',
  'TIMED_OUT',
  'CANCELLED',
];

/**
 * Payload for `POST /internal/runs/:flowRunId/terminal`.
 *
 * Posted by the runner immediately after writing the terminal `FlowRun.status`
 * to the DB. Svc validates, cross-checks `organizationId` against the row,
 * and fires the matching event on `KFEventEmitterV2`:
 *   FAILED     → run.failed
 *   SUCCEEDED  → run.completed
 *   TIMED_OUT  → run.timedOut
 *   CANCELLED  → run.cancelled
 *
 * See: meta/docs/superpowers/specs/2026-05-10-runner-terminal-events-bridge-design.md §5
 */
export class PostRunTerminalDTO {
  @ApiProperty({ description: 'Org of the FlowRun. Cross-checked server-side.' })
  @IsUUID()
  organizationId!: string;

  @ApiProperty({ description: 'Flow the run belongs to.' })
  @IsUUID()
  flowId!: string;

  @ApiPropertyOptional({
    description: 'Denormalised flow name for human-readable alert titles.',
    type: String,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(255)
  flowName?: string | null;

  @ApiProperty({
    description: 'Terminal status of the run.',
    enum: ['FAILED', 'SUCCEEDED', 'TIMED_OUT', 'CANCELLED'],
  })
  @IsIn(TERMINAL_STATUS_VALUES as readonly string[])
  status!: TerminalStatusString;

  @ApiPropertyOptional({
    description: 'Coarse error category, already redacted by stackRedactor.',
    type: String,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(64)
  errorType?: string | null;

  @ApiPropertyOptional({
    description: 'Top-level error message (already redacted).',
    type: String,
    nullable: true,
  })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(2000)
  errorMessage?: string | null;

  @ApiProperty({
    description: 'ISO timestamp the runner wrote the terminal status.',
    example: '2026-05-10T12:34:56.000Z',
  })
  @IsISO8601()
  finishedAt!: string;

  @ApiPropertyOptional({
    description:
      'Does the runner send `run-finished` on the event stream itself? False when no engine came to its end (lost worker, lost job, failure before the start); svc then sends it, so that open live views end. Not sent by runners older than 2026-12.',
    type: Boolean,
  })
  @IsOptional()
  @IsBoolean()
  runFinishedSent?: boolean;
}

/**
 * Payload shape that svc-side `@OnEvent` listeners receive when the controller
 * fires one of `run.failed` / `run.completed` / `run.timedOut` / `run.cancelled`.
 *
 * Note: `status` is NOT on the payload — the event NAME encodes it. This
 * matches the existing `RunTerminalEventPayload` interface declared in
 * `svc/src/alerts/eventControllers/runStatus.consumer.ts`.
 */
export interface RunTerminalEventPayload {
  organizationId: string;
  flowId: string;
  flowName?: string | null;
  flowRunId: string;
  errorType?: string | null;
  errorMessage?: string | null;
}
