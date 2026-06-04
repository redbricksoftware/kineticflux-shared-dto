var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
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
    // shared-dto-16 (decision, 2026-06-04): impersonationSessionId is INTENTIONALLY
    // visible — `platform_audit_logs` is a PLATFORM-ADMIN-only surface (gated by
    // PlatformAdminGuard, never serialized to org-facing APIs), and surfacing the
    // impersonation session is the whole point of this audit trail: impersonation
    // transparency for platform auditors. No @Exclude / @ApiHideProperty by design.
    impersonationSessionId;
};
__decorate([
    ApiProperty({ description: 'Stable UUID for the audit-log entry.', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'When the entry was written (UTC).', type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], PlatformAuditLog.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ description: 'User who took the action.', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "actorUserId", void 0);
__decorate([
    ApiProperty({ description: 'Platform-level role the actor was using at the time.', enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'ORG_ADMIN'] }),
    Column({ type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "actorRole", void 0);
__decorate([
    ApiProperty({ description: 'Dotted-action identifier (e.g. "platform.externalOrgId.updated").', type: String }),
    Column({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PlatformAuditLog.prototype, "action", void 0);
__decorate([
    ApiProperty({ description: 'Organization the action targeted, if any.', type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "targetOrgId", void 0);
__decorate([
    ApiProperty({ description: 'Resource type targeted, if any (e.g. "flow", "run", "organization").', type: String, nullable: true }),
    Column({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "targetResourceType", void 0);
__decorate([
    ApiProperty({ description: 'Resource id targeted, if any.', type: String, nullable: true }),
    Column({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "targetResourceId", void 0);
__decorate([
    ApiProperty({ description: 'Structured metadata captured at write time.', type: 'object', additionalProperties: true, nullable: true }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "metadata", void 0);
__decorate([
    ApiProperty({ description: 'FK to impersonation_sessions.id when this audit row was written during impersonation.', type: String, format: 'uuid', nullable: true }),
    Index('idx_platform_audit_impersonation_session'),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLog.prototype, "impersonationSessionId", void 0);
PlatformAuditLog = __decorate([
    Entity('platform_audit_logs'),
    Index('idx_platform_audit_created_at', ['createdAt']),
    Index('idx_platform_audit_actor', ['actorUserId', 'createdAt']),
    Index('idx_platform_audit_target_org', ['targetOrgId', 'createdAt'])
], PlatformAuditLog);
export { PlatformAuditLog };
