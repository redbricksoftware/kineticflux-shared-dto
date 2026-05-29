var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Unique, } from 'typeorm';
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
let ConnectorRateLimit = class ConnectorRateLimit {
    connectorRateLimitId;
    connectorId;
    connector;
    vendor;
    limitName;
    maxRequests;
    windowSeconds;
    alertThresholdPct;
    notes;
    organizationId;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Primary key (UUID v4).',
        example: 'c1a2b3d4-e5f6-7890-abcd-ef1234567890',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "connectorRateLimitId", void 0);
__decorate([
    ApiProperty({
        description: 'FK to the parent Connector catalog row.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "connectorId", void 0);
__decorate([
    ApiProperty({ description: 'Parent connector (relation).', type: () => Connector }),
    ManyToOne(() => Connector, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'connectorId', referencedColumnName: 'connectorId' }),
    __metadata("design:type", Object)
], ConnectorRateLimit.prototype, "connector", void 0);
__decorate([
    ApiProperty({
        description: "Denormalized vendor slug for fast reads without a JOIN — e.g. 'adp', 'slack', 'stripe'. Matches ComponentManifestDTO.vendor.",
        example: 'adp',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "vendor", void 0);
__decorate([
    ApiProperty({
        description: "Named limit bucket — e.g. 'core', 'webhooks', 'chat.postMessage'. Identifies which of the vendor's rate-limit tiers this row covers.",
        example: 'core',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "limitName", void 0);
__decorate([
    ApiProperty({
        description: "Vendor-published maximum requests allowed in one window (e.g. 60 calls per 60 s).",
        example: 60,
        type: Number,
    }),
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ConnectorRateLimit.prototype, "maxRequests", void 0);
__decorate([
    ApiProperty({
        description: 'Window duration in seconds (e.g. 60 = 1 minute, 3600 = 1 hour).',
        example: 60,
        type: Number,
    }),
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ConnectorRateLimit.prototype, "windowSeconds", void 0);
__decorate([
    ApiProperty({
        description: 'Utilization percentage at which a RATE_LIMIT_HIGH alert fires. Integer 1–99, default 80.',
        example: 80,
        type: Number,
        default: 80,
    }),
    Column({ type: 'integer', nullable: false, default: 80 }),
    __metadata("design:type", Number)
], ConnectorRateLimit.prototype, "alertThresholdPct", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Source reference for the limit value (vendor docs URL, ticket reference, etc.). Helps future maintainers verify the catalog row.',
        example: 'https://developers.adp.com/docs/rate-limits',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ConnectorRateLimit.prototype, "notes", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Owning organization id for per-org overrides; NULL = global default. v1 rows are always NULL.',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConnectorRateLimit.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, modifiedByUser).', type: () => StandardFields }),
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], ConnectorRateLimit.prototype, "standardFields", void 0);
ConnectorRateLimit = __decorate([
    Unique('UQ_connector_rate_limits_connector_name_org', ['connectorId', 'limitName', 'organizationId']),
    Index('IDX_connector_rate_limits_org', ['organizationId']),
    Index('IDX_connector_rate_limits_vendor', ['vendor']),
    Entity('connector_rate_limits')
], ConnectorRateLimit);
export { ConnectorRateLimit };
