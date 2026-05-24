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
exports.WebhookDelivery = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const flow_entity_1 = require("../runs/flow.entity");
const flowRun_entity_1 = require("../runs/flowRun.entity");
const decorators_1 = require("../shared/decorators");
const trigger_enum_1 = require("../shared/enums/trigger.enum");
const trigger_entity_1 = require("./trigger.entity");
/**
 * Append-only audit row for every webhook ingress hit — accept OR reject.
 * Pruned by retention cron (Phase 3); Phase 1 just writes them.
 *
 * `bodyHash` (sha256 of raw bytes) is captured by default. The actual body
 * lands in the resulting `FlowRun.inputs` only when the trigger config sets
 * `captureBody: true`, so by default no PII passes through this table.
 */
let WebhookDelivery = class WebhookDelivery {
    webhookDeliveryId;
    /**
     * Nullable to support the `NOT_FOUND` reject-path: when the URL params
     * resolve to no trigger row, the org isn't known and we'd otherwise have to
     * invent a phantom UUID that would fail the FK to `organizations`.
     */
    organizationId;
    organization;
    /**
     * Nullable to support the `NOT_FOUND` reject-path: when the URL params
     * resolve to no row, we still want a delivery record but cannot reference
     * a non-existent trigger.
     */
    triggerId;
    trigger;
    flowId;
    flow;
    /** Set on ACCEPTED rows; null on every reject path. */
    flowRunId;
    flowRun;
    result;
    receivedAt;
    sourceIp;
    userAgent;
    /** SHA-256 hex of the raw request body — for forensic dedupe, not the body itself. */
    bodyHash;
    /**
     * Signature header value as received. Keep it for forensic comparison; the
     * service-layer logger redacts it before logging. Never the secret.
     */
    sigHeader;
    /** HTTP status code returned to the caller. */
    status;
    latencyMs;
    /** Capped to 500 chars by the service before insert. */
    errorMessage;
    direction;
};
exports.WebhookDelivery = WebhookDelivery;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Primary key — one row per webhook ingress hit (accept or reject).',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "webhookDeliveryId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning organization id. Null on NOT_FOUND reject-paths where the URL params resolve to no trigger row.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved Trigger id. Null on NOT_FOUND reject-paths where no row matches the URL params.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "triggerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => trigger_entity_1.Trigger, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'triggerId', referencedColumnName: 'triggerId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "trigger", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved Flow id; nulls when the trigger lookup fails.',
        example: '33333333-3333-3333-3333-333333333333',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flow", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Set on ACCEPTED rows; null on every reject path.',
        example: '44444444-4444-4444-4444-444444444444',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowRunId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flowRun_entity_1.FlowRun, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowRun", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Outcome of the ingress attempt.',
        enum: trigger_enum_1.WebhookDeliveryResultENUM,
        enumName: 'WebhookDeliveryResultENUM',
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: trigger_enum_1.WebhookDeliveryResultENUM, nullable: false }),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "result", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the ingress request was received (server-side timestamp).',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'receivedAt' }),
    __metadata("design:type", Date)
], WebhookDelivery.prototype, "receivedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Caller source IP, as observed by the service.',
        example: '203.0.113.42',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "sourceIp", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Caller User-Agent header.',
        example: 'Stripe/1.0 (+https://stripe.com/docs/webhooks)',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "userAgent", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'SHA-256 hex of the raw request body — for forensic dedupe, not the body itself.',
        example: '0f1e2d3c4b5a69788796a5b4c3d2e1f00f1e2d3c4b5a69788796a5b4c3d2e1f0',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "bodyHash", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Signature header value as received. Kept for forensic comparison; redacted in logs. Never the secret.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "sigHeader", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'HTTP status code returned to the caller.',
        example: 202,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], WebhookDelivery.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Server-side processing latency in milliseconds.',
        example: 17,
        type: Number,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "latencyMs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Reject-path error message; capped to 500 chars by the service before insert.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this delivery is inbound (trigger ingress) or outbound (terminal notification)',
        example: 'inbound',
        enum: ['inbound', 'outbound'],
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 10, nullable: false, default: 'inbound' }),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "direction", void 0);
exports.WebhookDelivery = WebhookDelivery = __decorate([
    (0, typeorm_1.Index)('IX_webhook_deliveries_trigger_received', ['triggerId', 'receivedAt']),
    (0, typeorm_1.Index)('IX_webhook_deliveries_received', ['receivedAt']),
    (0, typeorm_1.Entity)('webhook_deliveries')
], WebhookDelivery);
