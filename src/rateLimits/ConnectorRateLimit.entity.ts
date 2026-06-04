import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  Unique,
} from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Connector } from '../connectors/connector.entity.js';

/**
 * Catalog of vendor-published rate limits.
 *
 * Read-mostly. Rows are inserted via seed migration; per-org overrides are out
 * of scope for v1 (organizationId is nullable — null = global default).
 *
 * Unique on (connectorId, limitName, organizationId) so a global default and a
 * future per-org override can coexist without a UNION.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §3.2
 */
@Unique('UQ_connector_rate_limits_connector_name_org', ['connectorId', 'limitName', 'organizationId'])
@Index('IDX_connector_rate_limits_org', ['organizationId'])
@Index('IDX_connector_rate_limits_vendor', ['vendor'])
@Entity('connector_rate_limits')
export class ConnectorRateLimit {
  @ApiProperty({
    description: 'Primary key (UUID v7).',
    example: '018f1a2b-3c4d-7e5f-8c9d-0e1f2a3b4c5d',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  connectorRateLimitId!: string;

  @ApiProperty({
    description: 'FK to the parent Connector catalog row.',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  connectorId!: string;

  @ApiProperty({ description: 'Parent connector (relation).', type: () => Connector })
  @ManyToOne(() => Connector, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'connectorId', referencedColumnName: 'connectorId' })
  connector!: Relation<Connector>;

  @ApiProperty({
    description: "Denormalized vendor slug for fast reads without a JOIN — e.g. 'adp', 'slack', 'stripe'. Matches ComponentManifestDTO.vendor.",
    example: 'adp',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  vendor!: string;

  @ApiProperty({
    description: "Named limit bucket — e.g. 'core', 'webhooks', 'chat.postMessage'. Identifies which of the vendor's rate-limit tiers this row covers.",
    example: 'core',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  limitName!: string;

  @ApiProperty({
    description: "Vendor-published maximum requests allowed in one window (e.g. 60 calls per 60 s).",
    example: 60,
    type: Number,
  })
  @Column({ type: 'integer', nullable: false })
  maxRequests!: number;

  @ApiProperty({
    description: 'Window duration in seconds (e.g. 60 = 1 minute, 3600 = 1 hour).',
    example: 60,
    type: Number,
  })
  @Column({ type: 'integer', nullable: false })
  windowSeconds!: number;

  @ApiProperty({
    description: 'Utilization percentage at which a RATE_LIMIT_HIGH alert fires. Integer 1–99, default 80.',
    example: 80,
    type: Number,
    default: 80,
  })
  @Column({ type: 'integer', nullable: false, default: 80 })
  alertThresholdPct!: number;

  @ApiPropertyOptional({
    description: 'Source reference for the limit value (vendor docs URL, ticket reference, etc.). Helps future maintainers verify the catalog row.',
    example: 'https://developers.adp.com/docs/rate-limits',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  notes!: string | null;

  @ApiPropertyOptional({
    description: 'Owning organization id for per-org overrides; NULL = global default. v1 rows are always NULL.',
    example: null,
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  organizationId!: string | null;

  @ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, modifiedByUser).', type: () => StandardFields })
  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
