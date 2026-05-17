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
exports.ImpersonationSession = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
let ImpersonationSession = class ImpersonationSession {
    id;
    adminUserId;
    targetUserId;
    targetOrgId;
    reason;
    startedAt;
    expiresAt;
    lastActivityAt;
    endedAt;
    endReason;
};
exports.ImpersonationSession = ImpersonationSession;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stable UUID for the impersonation session.', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Platform admin who initiated the session.', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "adminUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User being impersonated.', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "targetUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Organization context of the impersonation.', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "targetOrgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Free-form reason captured at session start (10-500 chars).', type: String }),
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], ImpersonationSession.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the session started.', type: String, format: 'date-time' }),
    (0, typeorm_1.Column)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationSession.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the session expires absent further activity.', type: String, format: 'date-time' }),
    (0, typeorm_1.Column)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationSession.prototype, "expiresAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last request activity timestamp; used by the sweeper to detect idle sessions.', type: String, format: 'date-time' }),
    (0, typeorm_1.Column)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationSession.prototype, "lastActivityAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'When the session ended (NULL while active).', type: String, format: 'date-time', nullable: true }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ImpersonationSession.prototype, "endedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: "Why the session ended: 'user' | 'idle' | 'hard_cap' | 'revoked'.", type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], ImpersonationSession.prototype, "endReason", void 0);
exports.ImpersonationSession = ImpersonationSession = __decorate([
    (0, typeorm_1.Entity)('impersonation_sessions')
    // Partial unique index — at most one active session per admin at any time.
    // Implemented as a raw partial UNIQUE INDEX in the migration; the class-level
    // @Index is just the TypeORM metadata hint for migration generation tooling.
    ,
    (0, typeorm_1.Index)('idx_imp_session_admin_active', ['adminUserId'], { where: '"endedAt" IS NULL' }),
    (0, typeorm_1.Index)('idx_imp_session_admin_started', ['adminUserId', 'startedAt']),
    (0, typeorm_1.Index)('idx_imp_session_target_org_started', ['targetOrgId', 'startedAt'])
], ImpersonationSession);
