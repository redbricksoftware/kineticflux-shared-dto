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
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const flow_entity_1 = require("../runs/flow.entity");
const flowRun_entity_1 = require("../runs/flowRun.entity");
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
};
exports.WebhookDelivery = WebhookDelivery;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "webhookDeliveryId", void 0);
__decorate([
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
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "triggerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => trigger_entity_1.Trigger, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'triggerId', referencedColumnName: 'triggerId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "trigger", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flow", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowRunId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flowRun_entity_1.FlowRun, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "flowRun", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: trigger_enum_1.WebhookDeliveryResultENUM, nullable: false }),
    __metadata("design:type", String)
], WebhookDelivery.prototype, "result", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'receivedAt' }),
    __metadata("design:type", Date)
], WebhookDelivery.prototype, "receivedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "sourceIp", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "userAgent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "bodyHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "sigHeader", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], WebhookDelivery.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "latencyMs", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], WebhookDelivery.prototype, "errorMessage", void 0);
exports.WebhookDelivery = WebhookDelivery = __decorate([
    (0, typeorm_1.Index)('IX_webhook_deliveries_trigger_received', ['triggerId', 'receivedAt']),
    (0, typeorm_1.Index)('IX_webhook_deliveries_received', ['receivedAt']),
    (0, typeorm_1.Entity)('webhook_deliveries')
], WebhookDelivery);
