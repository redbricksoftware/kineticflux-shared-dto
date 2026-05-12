import { ApiProperty } from '@nestjs/swagger';

/**
 * One cell of the execution-success heatmap — a (flow, hour-of-day) bucket
 * over the fixed 24h window. Sparse: only flow/hour pairs with at least one
 * run produce a cell.
 *
 * Per spec §5.8 — the heatmap window is always last-24h regardless of the
 * dashboard time-range selector.
 */
export class SuccessHeatmapCellDTO {
  @ApiProperty({ description: 'Flow id.', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  flowId: string;

  @ApiProperty({ description: 'Hour of day in UTC, 0..23.', example: 14, type: Number, minimum: 0, maximum: 23 })
  hour: number;

  @ApiProperty({ description: 'Percentage of runs in this bucket whose status is SUCCEEDED (0-100).', example: 96.5, type: Number })
  successPct: number;

  @ApiProperty({ description: 'Total runs in this bucket.', example: 124, type: Number })
  totalRuns: number;
}

/**
 * Execution-success heatmap payload. `flowIds` is the ordered y-axis (most-
 * recent activity first, capped at 12 per spec §5.8); `cells` is sparse so a
 * flow with traffic in only some hours is not padded with zeros on the wire.
 */
export class SuccessHeatmapDTO {
  @ApiProperty({ description: 'Ordered y-axis of flow ids (max 12 per spec). Names are looked up client-side via existing flow caches.', type: [String] })
  flowIds: string[];

  @ApiProperty({ description: 'Human-readable name keyed by `flowId`. Included so the widget does not need a second round-trip for names.', type: 'object', additionalProperties: { type: 'string' }, example: { '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10': 'Slack Welcome' } })
  flowNames: Record<string, string>;

  @ApiProperty({ description: 'Sparse cells — only flow/hour pairs with at least one run are present.', type: [SuccessHeatmapCellDTO] })
  cells: SuccessHeatmapCellDTO[];
}
