import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Response shape for `GET /organizations/:orgId/rate-limits`.
 *
 * Each element represents the current sliding-window state for one
 * (vendor, limitName) pair that exists in the `connector_rate_limits` catalog.
 * The array is ordered by `utilizationPct DESC NULLS LAST`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §7.2
 */
export class CurrentRateLimitDTO {
  @ApiProperty({
    description: "Vendor slug, e.g. 'adp', 'slack', 'stripe'. Matches ConnectorRateLimit.vendor.",
    example: 'adp',
    type: String,
  })
  vendor!: string;

  @ApiProperty({
    description: "Named limit bucket, e.g. 'core', 'webhooks', 'chat.postMessage'.",
    example: 'core',
    type: String,
  })
  limitName!: string;

  @ApiProperty({
    description: 'Window length in seconds from the catalog row.',
    example: 60,
    type: Number,
  })
  windowSeconds!: number;

  @ApiPropertyOptional({
    description: 'Vendor-published maximum requests in the window; null when the catalog row is missing.',
    example: 60,
    type: Number,
    nullable: true,
  })
  maxRequests!: number | null;

  @ApiProperty({
    description: 'Number of calls recorded in the trailing window (ZCARD over the sorted set).',
    example: 42,
    type: Number,
  })
  current!: number;

  @ApiPropertyOptional({
    description: 'floor(current / maxRequests * 100); null when maxRequests is null.',
    example: 70,
    type: Number,
    nullable: true,
  })
  utilizationPct!: number | null;

  @ApiProperty({
    description: 'Alert threshold percentage from the catalog row; defaults to 80.',
    example: 80,
    type: Number,
  })
  alertThresholdPct!: number;

  @ApiProperty({
    description: 'ISO 8601 timestamp at the moment the reading was taken.',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  observedAt!: string;
}
