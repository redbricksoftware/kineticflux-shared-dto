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
exports.PlatformAuditLog = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
let PlatformAuditLog = class PlatformAuditLog {
    id;
    createdAt;
    actorUserId;
    actorRole;
    action;
    targetOrgId;
    targetResourceType;
    targetResourceId;
    metadata;
    impersonationSessionId;
};
exports.PlatformAuditLog = PlatformAuditLog;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stable UUID for the audit-log entry.', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the entry was written (UTC).', type: String, format: 'date-time' }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], PlatformAuditLog.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User who took the action.', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Platform-level role the actor was using at the time.', enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'ORG_ADMIN'] }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "actorRole", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dotted-action identifier (e.g. "platform.externalOrgId.updated").', type: String }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Organization the action targeted, if any.', type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "targetOrgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resource type targeted, if any (e.g. "flow", "run", "organization").', type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "targetResourceType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resource id targeted, if any.', type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "targetResourceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Structured metadata captured at write time.', type: 'object', additionalProperties: true, nullable: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'FK to impersonation_sessions.id when this audit row was written during impersonation.', type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Index)('idx_platform_audit_impersonation_session'),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "impersonationSessionId", void 0);
exports.PlatformAuditLog = PlatformAuditLog = __decorate([
    (0, typeorm_1.Entity)('platform_audit_logs'),
    (0, typeorm_1.Index)('idx_platform_audit_created_at', ['createdAt']),
    (0, typeorm_1.Index)('idx_platform_audit_actor', ['actorUserId', 'createdAt']),
    (0, typeorm_1.Index)('idx_platform_audit_target_org', ['targetOrgId', 'createdAt'])
], PlatformAuditLog);
