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
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
let ImpersonationSession = class ImpersonationSession {
    id;
    adminUserId;
    targetUserId;
    targetOrgId;
    // shared-dto-15: varchar(500) mirrors the documented 10-500 char contract at
    // the DB layer (the 10-char floor stays in the svc ImpersonationSessionCreateDTO).
    // svc needs a migration: ALTER TABLE impersonation_sessions ALTER COLUMN "reason"
    // TYPE varchar(500) (no existing rows exceed 500 — svc DTO already capped them).
    reason;
    startedAt;
    expiresAt;
    lastActivityAt;
    endedAt;
    endReason;
};
__decorate([
    ApiProperty({ description: 'Stable UUID for the impersonation session.', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'Platform admin who initiated the session.', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "adminUserId", void 0);
__decorate([
    ApiProperty({ description: 'User being impersonated.', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "targetUserId", void 0);
__decorate([
    ApiProperty({ description: 'Organization context of the impersonation.', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "targetOrgId", void 0);
__decorate([
    ApiProperty({ description: 'Free-form reason captured at session start (10-500 chars).', type: String, maxLength: 500 }),
    Column({ type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "reason", void 0);
__decorate([
    ApiProperty({ description: 'When the session started.', type: String, format: 'date-time' }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationSession.prototype, "startedAt", void 0);
__decorate([
    ApiProperty({ description: 'When the session expires absent further activity.', type: String, format: 'date-time' }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationSession.prototype, "expiresAt", void 0);
__decorate([
    ApiProperty({ description: 'Last request activity timestamp; used by the sweeper to detect idle sessions.', type: String, format: 'date-time' }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationSession.prototype, "lastActivityAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When the session ended (NULL while active).', type: String, format: 'date-time', nullable: true }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ImpersonationSession.prototype, "endedAt", void 0);
__decorate([
    ApiPropertyOptional({ description: "Why the session ended: 'user' | 'idle' | 'hard_cap' | 'revoked'.", type: String, nullable: true }),
    Column({ type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], ImpersonationSession.prototype, "endReason", void 0);
ImpersonationSession = __decorate([
    Entity('impersonation_sessions')
    // Partial unique index — at most one active session per admin at any time.
    // Implemented as a raw partial UNIQUE INDEX in the migration; the class-level
    // @Index is just the TypeORM metadata hint for migration generation tooling.
    ,
    Index('idx_imp_session_admin_active', ['adminUserId'], { where: '"endedAt" IS NULL' }),
    Index('idx_imp_session_admin_started', ['adminUserId', 'startedAt']),
    Index('idx_imp_session_target_org_started', ['targetOrgId', 'startedAt'])
    // L17: backs the "impersonations OF this user, over time" compliance/audit query.
    ,
    Index('idx_imp_session_target_started', ['targetUserId', 'startedAt'])
], ImpersonationSession);
export { ImpersonationSession };
