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
exports.Trigger = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const flow_entity_1 = require("../runs/flow.entity");
const secretRef_entity_1 = require("../secrets/secretRef.entity");
const decorators_1 = require("../shared/decorators");
const trigger_enum_1 = require("../shared/enums/trigger.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
/**
 * A Trigger initiates a flow run from outside the executor. Each row maps
 * 1:1 to a trigger vertex inside `Flow.data.nodes`. A flow may have N triggers
 * (e.g. two webhook triggers, each with its own URL/secret).
 *
 * Single-Table-Inheritance via `kind`: Phase 1 only persists `WEBHOOK` rows,
 * but the discriminator is in place so SCHEDULE / QUEUE / MANUAL drop in later
 * without a schema change.
 *
 * Per-vertex uniqueness — exactly one Trigger row per `(flowId, vertexId)`.
 * Enforced both for editor sanity (drop a trigger, you get a row; delete the
 * vertex, the row goes away) and to make the webhook-ingress lookup an
 * uncontested index hit.
 */
let Trigger = class Trigger {
    triggerId;
    organizationId;
    organization;
    flowId;
    flow;
    /** The in-flow vertex this trigger materializes (matches `node.id` in `Flow.data`). */
    vertexId;
    kind;
    /** Human-friendly label for the trigger; optional, free-form. */
    name;
    enabled;
    /**
     * Kind-specific configuration. For `kind === WEBHOOK`, see
     * `WebhookTriggerConfig`. The shape is intentionally not constrained at the
     * DB layer; class-validator on the create/update DTO handles input shaping.
     */
    config;
    /**
     * Reference to the SecretRef that holds the signing secret plaintext in
     * Vault. Null when the strategy is `NONE`. The plaintext never lands in
     * Postgres — only the SecretRef pointer.
     */
    signingSecretRefId;
    signingSecretRef;
    /**
     * Reference to the SecretRef that holds the polling API key plaintext in
     * Vault. Null when the trigger has no polling credential — newly created
     * webhook triggers get one alongside the signing secret; existing pre-feature
     * rows have null until rotated. Plaintext never lands in Postgres.
     */
    pollingSecretRefId;
    pollingSecretRef;
    /**
     * Last time a request hit this trigger and was accepted. Used by the
     * editor to display "last triggered <relative-time> ago"; not load-bearing
     * for any execution decision.
     */
    lastTriggeredAt;
    standardFields;
};
exports.Trigger = Trigger;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Primary key — UUID for this Trigger row.',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Trigger.prototype, "triggerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id (tenant scope).',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    })
    // No standalone @Index here: the composite IX_triggers_org_kind
    // (organizationId, kind) covers org-only lookups via its leftmost prefix.
    ,
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Trigger.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Trigger.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning flow id; deletes cascade.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Trigger.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], Trigger.prototype, "flow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The in-flow vertex this trigger materializes (matches `node.id` in `Flow.data`).',
        example: 'node-webhook-1',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Trigger.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Discriminator for trigger kind; only WEBHOOK is persisted in Phase 1.',
        enum: trigger_enum_1.TriggerKindENUM,
        enumName: 'TriggerKindENUM',
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: trigger_enum_1.TriggerKindENUM, nullable: false }),
    __metadata("design:type", String)
], Trigger.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Human-friendly label for the trigger; optional, free-form.',
        example: 'Stripe charge.succeeded',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Trigger.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the trigger is currently active. Disabled triggers reject ingress with 410.',
        example: true,
        type: Boolean,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: true }),
    __metadata("design:type", Boolean)
], Trigger.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Kind-specific configuration. For `kind === WEBHOOK`, see `WebhookTriggerConfig`. The shape is not constrained at the DB layer.',
        type: 'object',
        additionalProperties: true,
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false, default: () => `'{}'` }),
    __metadata("design:type", Object)
], Trigger.prototype, "config", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Reference to the SecretRef that holds the signing secret plaintext. Null when strategy is NONE. Plaintext never lands in Postgres.',
        example: '33333333-3333-3333-3333-333333333333',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Trigger.prototype, "signingSecretRefId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, { nullable: true, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'signingSecretRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], Trigger.prototype, "signingSecretRef", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Reference to the SecretRef that holds the polling API key plaintext. Null when the trigger has no polling credential — newly created webhook triggers get one alongside the signing secret; existing pre-feature rows have null until rotated. Plaintext never lands in Postgres.',
        example: '7c2a8e1f-9b3d-4e5f-8a1c-2d3e4f5a6b7c',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Trigger.prototype, "pollingSecretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Polling SecretRef relation; null when the trigger has no polling credential.',
        type: () => secretRef_entity_1.SecretRef,
        nullable: true,
    }),
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'pollingSecretRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], Trigger.prototype, "pollingSecretRef", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Last time a request hit this trigger and was accepted. Used by the editor to display "last triggered ... ago".',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Trigger.prototype, "lastTriggeredAt", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Trigger.prototype, "standardFields", void 0);
exports.Trigger = Trigger = __decorate([
    (0, typeorm_1.Unique)('UQ_triggers_flow_vertex', ['flowId', 'vertexId']),
    (0, typeorm_1.Index)('IX_triggers_flow', ['flowId']),
    (0, typeorm_1.Index)('IX_triggers_org_kind', ['organizationId', 'kind']),
    (0, typeorm_1.Entity)('triggers')
], Trigger);
