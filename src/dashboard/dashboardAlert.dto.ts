import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AlertSeverityENUM } from '../alerts/alert.enum.js';

/**
 * Thin per-alert row for the dashboard "Recent alerts" widget. Mapped from
 * `AlertRowDTO` by the dashboard's alerts service. The fuller `AlertRowDTO`
 * remains available via `GET /organizations/:orgId/alerts` for the dedicated
 * alerts surface; this DTO is intentionally minimal so the dashboard widget
 * stays cheap.
 */
export class DashboardAlertDTO {
  @ApiProperty({ description: 'Alert id.', example: '8d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', type: String, format: 'uuid' })
  alertId!: string;

  @ApiProperty({ description: 'Severity bucket.', enum: AlertSeverityENUM, enumName: 'AlertSeverityENUM', example: AlertSeverityENUM.ERROR })
  severity!: AlertSeverityENUM;

  @ApiProperty({ description: 'Short title (max 200 chars).', example: 'Flow "Slack Welcome" failed', type: String })
  title!: string;

  @ApiProperty({ description: 'Server-computed milliseconds since the alert was first observed.', example: 60000, type: Number })
  ageMs!: number;

  @ApiPropertyOptional({ description: 'When the alert is sourced from a single run, that runId — used for the "open in run inspector" deep link.', example: null, type: String, format: 'uuid', nullable: true })
  sourceRunId!: string | null;
}
