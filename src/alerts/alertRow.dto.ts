import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  AlertKindENUM,
  AlertSeverityENUM,
  AlertSourceENUM,
} from './alert.enum.js';

/**
 * Read-side projection of `Alert` for the dashboard widget and list endpoint.
 *
 * Timestamps come over the wire as ISO strings (not Date objects). `ageMs` is
 * a server-computed convenience for the UI ("seen 12m ago") so the client
 * doesn't have to re-parse + diff.
 */
export class AlertRowDTO {
  @ApiProperty({ description: 'Alert id.', example: '8d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', type: String, format: 'uuid' })
  alertId!: string;

  @ApiProperty({ description: 'Owning organization id.', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  organizationId!: string;

  @ApiProperty({ enum: AlertKindENUM, enumName: 'AlertKindENUM', description: 'Alert kind.', example: AlertKindENUM.RUN_FAILED })
  kind!: AlertKindENUM;

  @ApiProperty({ enum: AlertSeverityENUM, enumName: 'AlertSeverityENUM', description: 'Severity.', example: AlertSeverityENUM.ERROR })
  severity!: AlertSeverityENUM;

  @ApiProperty({ description: 'Short title.', example: 'Flow "Slack Welcome" failed', type: String })
  title!: string;

  @ApiPropertyOptional({ description: 'Longer body; null when not provided by the producer.', example: null, type: String, nullable: true })
  body!: string | null;

  @ApiProperty({ enum: AlertSourceENUM, enumName: 'AlertSourceENUM', description: 'Source kind.', example: AlertSourceENUM.FLOW })
  source!: AlertSourceENUM;

  @ApiPropertyOptional({ description: 'Source identifier (typed by `source`).', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, nullable: true })
  sourceId!: string | null;

  @ApiProperty({ description: 'Producer payload.', example: { count: 3, runsAffected: 3, errorType: 'TIMEOUT' }, type: 'object', additionalProperties: true })
  impact!: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'When acknowledged (ISO); null when unacked.', example: null, type: String, format: 'date-time', nullable: true })
  ackedAt!: string | null;

  @ApiPropertyOptional({ description: 'User id that acked; null when unacked.', example: null, type: String, format: 'uuid', nullable: true })
  ackedByUserId!: string | null;

  @ApiPropertyOptional({ description: 'When the underlying incident was resolved (ISO).', example: null, type: String, format: 'date-time', nullable: true })
  resolvedAt!: string | null;

  @ApiPropertyOptional({ description: 'For recovery alerts: id of the linked incident.', example: null, type: String, format: 'uuid', nullable: true })
  relatedAlertId!: string | null;

  @ApiProperty({ description: 'When the alert was first observed (ISO).', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' })
  createdAt!: string;

  @ApiProperty({ description: 'Server-computed milliseconds since `createdAt`.', example: 60000, type: Number })
  ageMs!: number;
}

export class AlertRowListDTO {
  @ApiProperty({ type: [AlertRowDTO], description: 'Alert rows for the current page.' })
  items!: AlertRowDTO[];

  @ApiProperty({ type: String, nullable: true, description: 'Cursor for next page; null when no more results.' })
  nextCursor!: string | null;
}
