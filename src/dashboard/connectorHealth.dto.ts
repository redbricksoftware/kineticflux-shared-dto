import { ApiProperty } from '@nestjs/swagger';

/**
 * Connector-health donut payload — one count per health band plus a total.
 */
export class ConnectorHealthDTO {
  @ApiProperty({ description: 'Connectors in the HEALTHY band.', example: 8, type: Number })
  healthy!: number;

  @ApiProperty({ description: 'Connectors in the DEGRADED band.', example: 2, type: Number })
  degraded!: number;

  @ApiProperty({ description: 'Connectors in the ERROR band.', example: 1, type: Number })
  error!: number;

  @ApiProperty({ description: 'Connectors in the PAUSED band.', example: 1, type: Number })
  paused!: number;

  @ApiProperty({ description: 'Sum of all bands. Equals the donut center label.', example: 12, type: Number })
  total!: number;
}
