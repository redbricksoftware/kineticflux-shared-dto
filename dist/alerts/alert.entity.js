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
exports.Alert = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const user_entity_1 = require("../auth/user.entity");
const alert_enum_1 = require("./alert.enum");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
/**
 * Persistent alert primitive — one row per distinct surfaced incident.
 *
 * See `meta/docs/superpowers/specs/2026-05-08-alert-entity-design.md` for the
 * full producer/consumer contract. The DB-level CHECK constraints encode the
 * ack-vs-resolve distinction (§3.4) and recovery-link invariants.
 */
// NOTE (bug #13): there was a `kind IN ('RUN_RECOVERED','AUTH_RECOVERED') OR
// "resolvedAt" IS NULL OR "severity" = 'CRITICAL'` CHECK here. It was
// fundamentally wrong — Postgres CHECK runs on UPDATE as well as INSERT, so it
// blocked the legitimate flow where the recovery handler sets resolvedAt on the
// existing (non-recovery, non-CRITICAL) incident row. The active read model
// across alerts.service / alertsQuery / alertsRetention all rely on a resolved
// incident having resolvedAt set, so the constraint contradicted itself. The
// INSERT-side intent (no resolved-on-insert) is already maintained by app code
// in `insertFresh` and `insertRecoveryAndResolveIncident`, both of which hard-
// code `resolvedAt: null` on the INSERT.
let Alert = class Alert {
    alertId;
    organizationId;
    organization;
    kind;
    severity;
    title;
    body;
    source;
    sourceId;
    impact;
    ackBy;
    ackByUser;
    ackAt;
    resolvedAt;
    relatedAlertId;
    relatedAlert;
    createdAt;
    standardFields;
};
exports.Alert = Alert;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this alert.',
        example: '8d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Alert.prototype, "alertId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id (tenant boundary).',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Alert.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization (relation).', type: () => organization_entity_1.Organization }),
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Alert.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: alert_enum_1.AlertKindENUM,
        enumName: 'AlertKindENUM',
        description: 'Kind of alert (producer-defined).',
        example: alert_enum_1.AlertKindENUM.RUN_FAILED,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: alert_enum_1.AlertKindENUM, enumName: 'alerts_kind_enum', nullable: false }),
    __metadata("design:type", String)
], Alert.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: alert_enum_1.AlertSeverityENUM,
        enumName: 'AlertSeverityENUM',
        description: 'Severity bucket.',
        example: alert_enum_1.AlertSeverityENUM.ERROR,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: alert_enum_1.AlertSeverityENUM, enumName: 'alerts_severity_enum', nullable: false }),
    __metadata("design:type", String)
], Alert.prototype, "severity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Short human summary (max 200 chars).',
        example: 'Flow "Slack Welcome" failed',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Alert.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Longer human-readable description; null for kinds whose copy lives in impact/title.',
        example: 'TimeoutError: upstream took >30s',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Alert.prototype, "body", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: alert_enum_1.AlertSourceENUM,
        enumName: 'AlertSourceENUM',
        description: 'Logical source kind for sourceId.',
        example: alert_enum_1.AlertSourceENUM.FLOW,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: alert_enum_1.AlertSourceENUM, enumName: 'alerts_source_enum', nullable: false }),
    __metadata("design:type", String)
], Alert.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Identifier whose type is implied by `source` (flowId, flowRunId, userId, vendor, etc.). Stored as text to allow non-UUID future identities.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Alert.prototype, "sourceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Free-form per-producer payload (count, runsAffected, errorType, ...).',
        example: { count: 1, runsAffected: 1, errorType: 'TIMEOUT' },
        type: 'object',
        additionalProperties: true,
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false, default: () => `'{}'` }),
    __metadata("design:type", Object)
], Alert.prototype, "impact", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id that acknowledged this alert; null when unacked.',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Alert.prototype, "ackBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User that acknowledged (relation); null when unacked.', type: () => user_entity_1.User, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'ackBy', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], Alert.prototype, "ackByUser", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When the alert was acknowledged; null when unacked.',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Alert.prototype, "ackAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When the underlying incident was resolved (auto via recovery alert, or manual for CRITICAL).',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Alert.prototype, "resolvedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'For recovery alerts: id of the original incident this recovers. Null for forward incidents.',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Alert.prototype, "relatedAlertId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Original incident this alert recovers (relation); only set on RUN_RECOVERED/AUTH_RECOVERED.', type: () => Alert, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => Alert, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'relatedAlertId', referencedColumnName: 'alertId' }),
    __metadata("design:type", Object)
], Alert.prototype, "relatedAlert", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the alert was created (insert) or first observed (merged rows keep their original createdAt).',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], Alert.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Standard audit fields (createdDate, updatedDate, modifiedByUser).', type: () => standardField_entity_1.StandardFields }),
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Alert.prototype, "standardFields", void 0);
exports.Alert = Alert = __decorate([
    (0, typeorm_1.Check)(
    // Only recovery kinds carry the back-pointer; forward incidents don't link.
    `"relatedAlertId" IS NULL OR "kind" IN ('RUN_RECOVERED','AUTH_RECOVERED')`),
    (0, typeorm_1.Check)(
    // If acked, we know who acked. (System-auto-ack would relax this.)
    `"ackAt" IS NULL OR "ackBy" IS NOT NULL`),
    (0, typeorm_1.Index)('IDX_alerts_org_createdAt', ['organizationId', 'createdAt']),
    (0, typeorm_1.Index)('IDX_alerts_sourceId', ['sourceId']),
    (0, typeorm_1.Entity)('alerts')
], Alert);
