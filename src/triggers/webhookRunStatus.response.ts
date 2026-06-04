import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../shared/enums/flowRun.enum.js';

export class WebhookRunStatusLinksDTO {
  @ApiProperty({
    description: 'Self link — the URL the caller is currently polling.',
    example: '/webhooks/019e1711-ef2a-7935-9374-bb1d0389b913/019e1c26-0259-7f5e-95ea-a9e0f60960bc/runs/019e1c2e-5df4-7677-9bac-bed2516120a5',
    type: String,
  })
  self!: string;
}

export class WebhookRunStatusResponseDTO {
  @ApiProperty({ description: 'Flow run id.', example: '019e1c2e-5df4-7677-9bac-bed2516120a5', type: String, format: 'uuid' })
  flowRunId!: string;

  @ApiProperty({ description: 'Flow id this run belongs to.', example: '019e1711-ef2a-7935-9374-bb1d0389b913', type: String, format: 'uuid' })
  flowId!: string;

  @ApiProperty({ description: 'Trigger id that initiated this run.', example: '019e1c26-0259-7f5e-95ea-a9e0f60960bc', type: String, format: 'uuid' })
  triggerId!: string;

  @ApiProperty({ enum: RunStatusENUM, enumName: 'RunStatusENUM', description: 'Current run lifecycle status.', example: RunStatusENUM.RUNNING })
  status!: RunStatusENUM;

  @ApiProperty({ description: 'When the run was enqueued.', example: '2026-05-12T18:23:11.482Z', type: String, format: 'date-time' })
  enqueuedAt!: string;

  @ApiProperty({ description: 'When the worker began executing this run; null while QUEUED.', example: '2026-05-12T18:23:12.901Z', type: String, format: 'date-time', nullable: true })
  startedAt!: string | null;

  @ApiProperty({ description: 'When the run reached a terminal state; null while in-flight.', example: null, type: String, format: 'date-time', nullable: true })
  finishedAt!: string | null;

  @ApiProperty({ description: 'Run duration in ms; null until terminal.', example: null, type: Number, nullable: true })
  durationMs!: number | null;

  @ApiPropertyOptional({
    description: "Engine's final result envelope (FlowRun.result pass-through). Non-null only after SUCCEEDED.",
    nullable: true,
    type: 'object',
    additionalProperties: true,
  })
  result!: object | null;

  @ApiPropertyOptional({
    description: 'Terminal error JSON (FlowRun.error pass-through). Non-null only on FAILED / TIMED_OUT / CANCELLED.',
    nullable: true,
    type: 'object',
    additionalProperties: true,
  })
  error!: object | null;

  @ApiProperty({ type: WebhookRunStatusLinksDTO })
  links!: WebhookRunStatusLinksDTO;
}
