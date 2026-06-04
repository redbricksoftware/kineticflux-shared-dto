import { ApiProperty } from '@nestjs/swagger';

/**
 * Per-flow row for the "Top flows by volume + success rate" widget.
 */
export class TopFlowsRowDTO {
  @ApiProperty({ description: 'Flow id.', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  flowId!: string;

  @ApiProperty({ description: 'User-visible flow name at the time of the query.', example: 'Slack Welcome', type: String })
  flowName!: string;

  @ApiProperty({ description: 'Total runs for this flow in the window.', example: 1234, type: Number })
  totalRuns!: number;

  @ApiProperty({ description: 'Percentage of runs whose status is SUCCEEDED (0-100).', example: 99.2, type: Number })
  successPct!: number;
}
