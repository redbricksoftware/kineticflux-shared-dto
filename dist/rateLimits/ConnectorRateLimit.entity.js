"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectorRateLimit = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const connector_entity_1 = require("../connectors/connector.entity");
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
exports.ConnectorRateLimit = ConnectorRateLimit;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Primary key (UUID v4).',
        example: 'c1a2b3d4-e5f6-7890-abcd-ef1234567890',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "connectorRateLimitId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'FK to the parent Connector catalog row.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Parent connector (relation).', type: () => connector_entity_1.Connector }),
    (0, typeorm_1.ManyToOne)(() => connector_entity_1.Connector, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'connectorId', referencedColumnName: 'connectorId' }),
    __metadata("design:type", Object)
], ConnectorRateLimit.prototype, "connector", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Denormalized vendor slug for fast reads without a JOIN — e.g. 'adp', 'slack', 'stripe'. Matches ComponentManifestDTO.vendor.",
        example: 'adp',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Named limit bucket — e.g. 'core', 'webhooks', 'chat.postMessage'. Identifies which of the vendor's rate-limit tiers this row covers.",
        example: 'core',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorRateLimit.prototype, "limitName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Vendor-published maximum requests allowed in one window (e.g. 60 calls per 60 s).",
        example: 60,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ConnectorRateLimit.prototype, "maxRequests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Window duration in seconds (e.g. 60 = 1 minute, 3600 = 1 hour).',
        example: 60,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ConnectorRateLimit.prototype, "windowSeconds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Utilization percentage at which a RATE_LIMIT_HIGH alert fires. Integer 1–99, default 80.',
        example: 80,
        type: Number,
        default: 80,
    }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: false, default: 80 }),
    __metadata("design:type", Number)
], ConnectorRateLimit.prototype, "alertThresholdPct", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Source reference for the limit value (vendor docs URL, ticket reference, etc.). Helps future maintainers verify the catalog row.',
        example: 'https://developers.adp.com/docs/rate-limits',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ConnectorRateLimit.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning organization id for per-org overrides; NULL = global default. v1 rows are always NULL.',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConnectorRateLimit.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Standard audit fields (createdDate, updatedDate, modifiedByUser).', type: () => standardField_entity_1.StandardFields }),
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], ConnectorRateLimit.prototype, "standardFields", void 0);
exports.ConnectorRateLimit = ConnectorRateLimit = __decorate([
    (0, typeorm_1.Unique)('UQ_connector_rate_limits_connector_name_org', ['connectorId', 'limitName', 'organizationId']),
    (0, typeorm_1.Index)('IDX_connector_rate_limits_org', ['organizationId']),
    (0, typeorm_1.Index)('IDX_connector_rate_limits_vendor', ['vendor']),
    (0, typeorm_1.Entity)('connector_rate_limits')
], ConnectorRateLimit);
