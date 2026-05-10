import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

/**
 * DTO for updating a `ConnectorRateLimit` catalog row.
 *
 * No public CRUD endpoint exists in v1 (rows are managed via migration).
 * Ships now so the future Settings → Connectors UI has a ready type.
 * `connectorId`, `vendor`, `limitName`, and `organizationId` are identity
 * fields — they cannot be changed via update.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §12
 */
export class UpdateConnectorRateLimitDTO {
  @ApiPropertyOptional({
    description: 'New vendor-published maximum requests in the window.',
    example: 100,
    type: Number,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  maxRequests?: number;

  @ApiPropertyOptional({
    description: 'New window duration in seconds.',
    example: 3600,
    type: Number,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  windowSeconds?: number;

  @ApiPropertyOptional({
    description: 'New utilization percentage threshold for RATE_LIMIT_HIGH alerts (1–99).',
    example: 75,
    type: Number,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(99)
  alertThresholdPct?: number;

  @ApiPropertyOptional({
    description: 'Updated source reference (vendor docs URL, ticket reference, etc.).',
    example: 'https://developers.adp.com/docs/rate-limits',
    type: String,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  notes?: string;
}
