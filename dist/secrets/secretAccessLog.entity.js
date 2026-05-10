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
exports.SecretAccessLog = exports.SecretAccessSourceENUM = exports.SecretAccessActionENUM = exports.SecretAccessActorTypeENUM = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
const secretRef_entity_1 = require("./secretRef.entity");
var SecretAccessActorTypeENUM;
(function (SecretAccessActorTypeENUM) {
    SecretAccessActorTypeENUM["USER"] = "USER";
    SecretAccessActorTypeENUM["WORKER"] = "WORKER";
    SecretAccessActorTypeENUM["SYSTEM"] = "SYSTEM";
})(SecretAccessActorTypeENUM || (exports.SecretAccessActorTypeENUM = SecretAccessActorTypeENUM = {}));
var SecretAccessActionENUM;
(function (SecretAccessActionENUM) {
    SecretAccessActionENUM["READ"] = "READ";
    SecretAccessActionENUM["WRITE"] = "WRITE";
    SecretAccessActionENUM["DELETE"] = "DELETE";
    SecretAccessActionENUM["AUTH_FAILED"] = "AUTH_FAILED";
    // Phase 2 additions:
    SecretAccessActionENUM["KEK_INIT"] = "KEK_INIT";
    SecretAccessActionENUM["KEK_ROTATE"] = "KEK_ROTATE";
    SecretAccessActionENUM["KEK_VERIFY"] = "KEK_VERIFY";
    SecretAccessActionENUM["KEK_LOCK"] = "KEK_LOCK";
    SecretAccessActionENUM["KEK_RECOVER"] = "KEK_RECOVER";
    SecretAccessActionENUM["DEK_WRAP"] = "DEK_WRAP";
    SecretAccessActionENUM["DEK_UNWRAP"] = "DEK_UNWRAP";
    SecretAccessActionENUM["MIGRATION_WRAP"] = "MIGRATION_WRAP";
    SecretAccessActionENUM["MIGRATION_ROLLBACK"] = "MIGRATION_ROLLBACK";
    SecretAccessActionENUM["PHASE1_FALLBACK"] = "PHASE1_FALLBACK";
})(SecretAccessActionENUM || (exports.SecretAccessActionENUM = SecretAccessActionENUM = {}));
var SecretAccessSourceENUM;
(function (SecretAccessSourceENUM) {
    SecretAccessSourceENUM["SVC"] = "SVC";
    SecretAccessSourceENUM["RUNNER"] = "RUNNER";
})(SecretAccessSourceENUM || (exports.SecretAccessSourceENUM = SecretAccessSourceENUM = {}));
let SecretAccessLog = class SecretAccessLog {
    accessLogId;
    // Nullable so platform-level operations (no owning org, e.g. Assist platform
    // API-key writes) can still be audited.
    organizationId;
    organization;
    secretRefId;
    // Loose reference: audit logs record events for refs that may not exist yet
    // (mid-create rollback), have been deleted, or never existed (AUTH_FAILED).
    secretRef;
    actorType;
    actorId;
    action;
    source;
    ipAddress;
    succeeded;
    errorReason;
    createdAt;
};
exports.SecretAccessLog = SecretAccessLog;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Access log entry primary key (UUID v4).',
        example: 'cc11dd22-ee33-ff44-aa55-bb6677889900',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "accessLogId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning organization id. Null for platform-level operations (e.g. Assist platform API-key writes) that have no owning org.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], SecretAccessLog.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], SecretAccessLog.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'SecretRef the action targeted. Loose reference: may be null for AUTH_FAILED events or for refs deleted/mid-create rolled back after the event.',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "secretRefId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => secretRef_entity_1.SecretRef, {
        nullable: true,
        onDelete: 'SET NULL',
        createForeignKeyConstraints: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'secretRefId', referencedColumnName: 'secretRefId' }),
    __metadata("design:type", Object)
], SecretAccessLog.prototype, "secretRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Actor category for the access event.',
        enum: SecretAccessActorTypeENUM,
        enumName: 'SecretAccessActorTypeENUM',
        example: SecretAccessActorTypeENUM.USER,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: SecretAccessActorTypeENUM, nullable: false }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "actorType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Free-form actor identifier. For USER it is the user id; for WORKER/SYSTEM it is a process or job identifier.',
        example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "actorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Action performed against the secret store.',
        enum: SecretAccessActionENUM,
        enumName: 'SecretAccessActionENUM',
        example: SecretAccessActionENUM.READ,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: SecretAccessActionENUM, nullable: false }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Process that recorded the event.',
        enum: SecretAccessSourceENUM,
        enumName: 'SecretAccessSourceENUM',
        example: SecretAccessSourceENUM.SVC,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: SecretAccessSourceENUM, nullable: false }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Source IP address of the request, when available.',
        example: '203.0.113.42',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'inet', nullable: true }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "ipAddress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the action completed successfully.',
        example: true,
        type: Boolean,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false }),
    __metadata("design:type", Boolean)
], SecretAccessLog.prototype, "succeeded", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form failure reason; populated when succeeded = false.',
        example: 'vault token expired',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SecretAccessLog.prototype, "errorReason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO datetime when the event was recorded.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false, default: () => 'NOW()' }),
    __metadata("design:type", Date)
], SecretAccessLog.prototype, "createdAt", void 0);
exports.SecretAccessLog = SecretAccessLog = __decorate([
    (0, typeorm_1.Entity)('secret_access_logs'),
    (0, typeorm_1.Index)(['organizationId', 'createdAt']),
    (0, typeorm_1.Index)(['secretRefId', 'createdAt'])
], SecretAccessLog);
