import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';

/**
 * DTO for creating a `ConnectorRateLimit` catalog row.
 *
 * No public CRUD endpoint exists in v1 (rows are inserted via migration).
 * Ships now so the future Settings → Connectors UI has a ready type.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §12
 */
export class CreateConnectorRateLimitDTO {
  @ApiProperty({
    description: 'FK to the parent Connector catalog row.',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  connectorId!: string;

  @ApiProperty({
    description: "Denormalized vendor slug — e.g. 'adp', 'slack', 'stripe'.",
    example: 'adp',
    type: String,
  })
  @IsString()
  @MaxLength(64)
  vendor!: string;

  @ApiProperty({
    description: "Named limit bucket — e.g. 'core', 'webhooks', 'chat.postMessage'.",
    example: 'core',
    type: String,
  })
  @IsString()
  @MaxLength(64)
  limitName!: string;

  @ApiProperty({
    description: 'Vendor-published maximum requests in the window.',
    example: 60,
    type: Number,
  })
  @IsInt()
  @Min(1)
  maxRequests!: number;

  @ApiProperty({
    description: 'Window duration in seconds.',
    example: 60,
    type: Number,
  })
  @IsInt()
  @Min(1)
  windowSeconds!: number;

  @ApiPropertyOptional({
    description: 'Utilization percentage at which a RATE_LIMIT_HIGH alert fires. Default 80.',
    example: 80,
    type: Number,
    default: 80,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(99)
  alertThresholdPct?: number;

  @ApiPropertyOptional({
    description: 'Source reference for the limit value (vendor docs URL, etc.).',
    example: 'https://developers.adp.com/docs/rate-limits',
    type: String,
  })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  notes?: string;

  @ApiPropertyOptional({
    description: 'Organization id for a per-org override; omit for global default.',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @IsOptional()
  @IsUUID()
  organizationId?: string;
}
