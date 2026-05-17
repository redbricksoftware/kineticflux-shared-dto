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
exports.PlatformEventLog = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
let PlatformEventLog = class PlatformEventLog {
    id;
    occurredAt;
    eventName;
    organizationId;
    actorUserId;
    payload;
    redactionStatus;
    impersonationSessionId;
};
exports.PlatformEventLog = PlatformEventLog;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stable UUID for the event-log entry.', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], PlatformEventLog.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the originating event occurred (UTC).', type: String, format: 'date-time' }),
    (0, typeorm_1.Column)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], PlatformEventLog.prototype, "occurredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dotted event name from KFEventEmitterV2 (e.g. "flow.created", "run.completed").', type: String }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PlatformEventLog.prototype, "eventName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Organization the event relates to. Null for platform-level events.', type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLog.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User who took the action. Null for system-initiated events.', type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLog.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Redacted event payload.', type: Object }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], PlatformEventLog.prototype, "payload", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Redaction provenance for this row.', enum: ['redacted', 'unredacted_safe', 'dropped'] }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, default: 'redacted' }),
    __metadata("design:type", String)
], PlatformEventLog.prototype, "redactionStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'FK to impersonation_sessions.id when this event was emitted during impersonation.', type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Index)('idx_pel_impersonation_session'),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLog.prototype, "impersonationSessionId", void 0);
exports.PlatformEventLog = PlatformEventLog = __decorate([
    (0, typeorm_1.Entity)('platform_event_logs'),
    (0, typeorm_1.Index)('idx_pel_occurred_at', ['occurredAt']),
    (0, typeorm_1.Index)('idx_pel_event_name_occurred_at', ['eventName', 'occurredAt']),
    (0, typeorm_1.Index)('idx_pel_org_occurred_at', ['organizationId', 'occurredAt']),
    (0, typeorm_1.Index)('idx_pel_actor_occurred_at', ['actorUserId', 'occurredAt'])
], PlatformEventLog);
