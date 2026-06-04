import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ConnectorHealthStatusENUM } from '../shared/enums/connectorHealthStatus.enum.js';

/**
 * Per-vendor row for the connector-status table.
 */
export class ConnectorStatusRowDTO {
  @ApiProperty({ description: "Vendor slug. Lowercase; matches ComponentManifestDTO.vendor (e.g. 'slack', 'adp', 'stripe').", example: 'slack', type: String })
  vendor!: string;

  @ApiProperty({ description: 'User-facing label, derived from vendor catalog or vendor itself when no catalog entry.', example: 'Slack', type: String })
  displayName!: string;

  @ApiProperty({ description: 'Health band over the window.', enum: ConnectorHealthStatusENUM, enumName: 'ConnectorHealthStatusENUM', example: ConnectorHealthStatusENUM.HEALTHY })
  status!: ConnectorHealthStatusENUM;

  @ApiProperty({ description: 'Failed/timed-out vertices as a percentage of total terminal vertices for this vendor (0-100).', example: 0.42, type: Number })
  errorRatePct!: number;

  @ApiPropertyOptional({ description: 'p50 vertex execution latency in milliseconds; null when no terminal vertices in window.', example: 187, type: Number, nullable: true })
  p50LatencyMs!: number | null;

  @ApiProperty({ description: 'Total vertex executions for this vendor in the window.', example: 1234, type: Number })
  totalRuns!: number;
}
