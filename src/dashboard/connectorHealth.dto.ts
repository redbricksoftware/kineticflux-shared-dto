import { ApiProperty } from '@nestjs/swagger';

/**
 * Health-band classification for a single connector vendor.
 *
 *   HEALTHY  — error rate < 1% over the window AND total > 0.
 *   DEGRADED — 1% <= error rate < 10%.
 *   ERROR    — error rate >= 10%, or most-recent terminal run is FAILED.
 *   PAUSED   — total = 0 over the window AND no active flow references the vendor.
 */
export enum ConnectorHealthStatusENUM {
  HEALTHY = 'HEALTHY',
  DEGRADED = 'DEGRADED',
  ERROR = 'ERROR',
  PAUSED = 'PAUSED',
}

/**
 * Connector-health donut payload — one count per health band plus a total.
 */
export class ConnectorHealthDTO {
  @ApiProperty({ description: 'Connectors in the HEALTHY band.', example: 8, type: Number })
  healthy: number;

  @ApiProperty({ description: 'Connectors in the DEGRADED band.', example: 2, type: Number })
  degraded: number;

  @ApiProperty({ description: 'Connectors in the ERROR band.', example: 1, type: Number })
  error: number;

  @ApiProperty({ description: 'Connectors in the PAUSED band.', example: 1, type: Number })
  paused: number;

  @ApiProperty({ description: 'Sum of all bands. Equals the donut center label.', example: 12, type: Number })
  total: number;
}
