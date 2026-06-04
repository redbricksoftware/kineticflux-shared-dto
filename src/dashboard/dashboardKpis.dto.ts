import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Direction of the KPI delta vs the immediately preceding equal-length window.
 * Type alias rather than enum so the value lives entirely in the DTO surface.
 */
export type KpiDeltaDirection = 'UP' | 'DOWN' | 'FLAT';

/**
 * Single KPI value with its previous-window comparison.
 */
export class KpiValueDTO {
  @ApiProperty({ description: 'Value over the current window.', example: 1234, type: Number })
  current!: number;

  @ApiPropertyOptional({ description: 'Value over the immediately preceding equal-length window; null when no prior data.', example: 1100, type: Number, nullable: true })
  previous!: number | null;

  @ApiPropertyOptional({ description: 'Percentage change current vs previous; null when previous is 0 or null.', example: 12.18, type: Number, nullable: true })
  deltaPct!: number | null;

  @ApiProperty({ description: 'Direction summary derived from deltaPct.', example: 'UP', enum: ['UP', 'DOWN', 'FLAT'] })
  deltaDirection!: KpiDeltaDirection;
}

/**
 * Headline KPI strip — five at-a-glance numbers for the dashboard top row.
 *
 * `slaCompliancePct` in v1 = `100 - errorRatePct.current` (no per-flow SLA
 * targets exist yet — see spec §11 Q4). The DTO shape is stable so the math
 * can swap without changing the wire contract.
 */
export class DashboardKpisDTO {
  @ApiProperty({ description: 'Distinct connector vendors appearing in any active flow over the window.', type: () => KpiValueDTO })
  activeConnectors!: KpiValueDTO;

  @ApiProperty({ description: 'Average flow runs per minute over the window.', type: () => KpiValueDTO })
  eventsPerMin!: KpiValueDTO;

  @ApiProperty({ description: 'Failed/timed-out runs as a percentage of total terminal runs (0-100).', type: () => KpiValueDTO })
  errorRatePct!: KpiValueDTO;

  @ApiProperty({ description: 'Mean (finishedAt - startedAt) in milliseconds over terminal runs in the window.', type: () => KpiValueDTO })
  avgLatencyMs!: KpiValueDTO;

  @ApiProperty({ description: 'SLA compliance percentage (0-100). v1 reduces to (100 - errorRatePct).', type: () => KpiValueDTO })
  slaCompliancePct!: KpiValueDTO;

  @ApiProperty({ description: 'ISO timestamp the snapshot was generated.', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' })
  generatedAt!: string;

  @ApiProperty({ description: 'ISO timestamp marking the start of the current window.', example: '2026-05-08T12:00:00.000Z', type: String, format: 'date-time' })
  windowStart!: string;

  @ApiProperty({ description: 'ISO timestamp marking the end of the current window.', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' })
  windowEnd!: string;
}
