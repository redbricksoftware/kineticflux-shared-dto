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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { FlowRun } from '../runs/flowRun.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum.js';
import { WebhookDirectionENUM } from '../shared/enums/webhookDirection.enum.js';
import { Trigger } from './trigger.entity.js';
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
    /**
     * Whether the sender proved who it is, or its event started a run. Anybody can cause a
     * row without it, so those are only counted for the author of the flow. (svc-999-01)
     */
    verified;
    /** What the event is, in the words of the vendor: one short line. Null when unknown. */
    eventType;
    /** The id that the vendor gives the event, the same each time it is sent. Only of an accepted event. (svc-1007-01) */
    vendorEventId;
};
__decorate([
    ApiProperty({
        description: 'Primary key — one row per webhook ingress hit (accept or reject).',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "webhookDeliveryId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Owning organization id. Null on NOT_FOUND reject-paths where the URL params resolve to no trigger row.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    })
    // M6: no standalone @Index — covered by IX_webhook_deliveries_org_received's
    // leftmost prefix.
    ,
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: true }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "organization", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved Trigger id. Null on NOT_FOUND reject-paths where no row matches the URL params.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "triggerId", void 0);
__decorate([
    ManyToOne(() => Trigger, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'triggerId', referencedColumnName: 'triggerId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "trigger", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved Flow id; nulls when the trigger lookup fails.',
        example: '33333333-3333-3333-3333-333333333333',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flow", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Set on ACCEPTED rows; null on every reject path.',
        example: '44444444-4444-4444-4444-444444444444',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowRunId", void 0);
__decorate([
    ManyToOne(() => FlowRun, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'flowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowRun", void 0);
__decorate([
    ApiProperty({
        description: 'Outcome of the ingress attempt.',
        enum: WebhookDeliveryResultENUM,
        enumName: 'WebhookDeliveryResultENUM',
    })
    // enumName pinned to the InitialSchema baseline name. Zero schema delta.
    ,
    Column({ type: 'enum', enum: WebhookDeliveryResultENUM, nullable: false, enumName: 'webhook_deliveries_result_enum' }),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "result", void 0);
__decorate([
    ApiProperty({
        description: 'When the ingress request was received (server-side timestamp).',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz', name: 'receivedAt' }),
    __metadata("design:type", Date)
], WebhookDelivery.prototype, "receivedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Caller source IP, as observed by the service.',
        example: '203.0.113.42',
        type: String,
        nullable: true,
    })
    // N1: inet (was text) — matches secret_access_logs.ipAddress; compact + validated.
    ,
    Column({ type: 'inet', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "sourceIp", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Caller User-Agent header.',
        example: 'Stripe/1.0 (+https://stripe.com/docs/webhooks)',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "userAgent", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'SHA-256 hex of the raw request body — for forensic dedupe, not the body itself.',
        example: '0f1e2d3c4b5a69788796a5b4c3d2e1f00f1e2d3c4b5a69788796a5b4c3d2e1f0',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "bodyHash", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Signature header value as received. Kept for forensic comparison; redacted in logs. Never the secret.',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "sigHeader", void 0);
__decorate([
    ApiProperty({
        description: 'HTTP status code returned to the caller.',
        example: 202,
        type: Number,
    }),
    Column({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], WebhookDelivery.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Server-side processing latency in milliseconds.',
        example: 17,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "latencyMs", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Reject-path error message; capped to 500 chars by the service before insert.',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "errorMessage", void 0);
__decorate([
    ApiProperty({
        description: 'Whether this delivery is inbound (trigger ingress) or outbound (terminal notification)',
        enum: WebhookDirectionENUM,
        enumName: 'WebhookDirectionENUM',
        example: WebhookDirectionENUM.INBOUND,
    }),
    Column({
        type: 'enum',
        enum: WebhookDirectionENUM,
        enumName: 'webhook_direction_enum',
        nullable: false,
        default: WebhookDirectionENUM.INBOUND,
    }),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "direction", void 0);
__decorate([
    ApiProperty({ description: 'Whether the request came from the vendor for certain.', type: Boolean, example: true }),
    Column({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], WebhookDelivery.prototype, "verified", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Type of the event.', type: String, example: 'orders/create', nullable: true }),
    Column({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "eventType", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Id of the event at the vendor.', type: String, example: 'evt_1PZ', nullable: true }),
    Column({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "vendorEventId", void 0);
WebhookDelivery = __decorate([
    Index('IX_webhook_deliveries_trigger_received', ['triggerId', 'receivedAt'])
    // The deliveries that the author of a flow sees, newest first. (svc-999-01)
    ,
    Index('IX_webhook_deliveries_trigger_verified', ['triggerId', 'receivedAt', 'webhookDeliveryId'], { where: 'verified' })
    // One accepted row per event of a vendor, also when it is sent again days later. (svc-1007-01)
    ,
    Index('UQ_webhook_deliveries_trigger_vendorEvent_accepted', ['triggerId', 'vendorEventId'], { unique: true, where: `result = 'ACCEPTED' AND "triggerId" IS NOT NULL AND "vendorEventId" IS NOT NULL` }),
    Index('IX_webhook_deliveries_received', ['receivedAt'])
    // M6: org-scoped deliverability dashboards filter org + order by time; this
    // composite serves that and the org-only prefix, replacing the former standalone
    // (organizationId) index.
    ,
    Index('IX_webhook_deliveries_org_received', ['organizationId', 'receivedAt']),
    Entity('webhook_deliveries')
], WebhookDelivery);
export { WebhookDelivery };
