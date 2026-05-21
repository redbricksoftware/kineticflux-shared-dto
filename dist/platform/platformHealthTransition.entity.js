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
exports.PlatformHealthTransition = void 0;
// shared-dto/src/platform/platformHealthTransition.entity.ts
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
let PlatformHealthTransition = class PlatformHealthTransition {
    id;
    entityId;
    fromStatus;
    toStatus;
    atTs;
    errorSummary;
    createdAt;
};
exports.PlatformHealthTransition = PlatformHealthTransition;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stable UUID for the transition row.', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Health entity identifier (e.g., "postgres-primary").', type: String }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, name: 'entity_id' }),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "entityId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Prior status.', enum: ['up', 'down', 'unknown'] }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, name: 'from_status' }),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "fromStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'New status.', enum: ['up', 'down'] }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, name: 'to_status' }),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "toStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the transition occurred (UTC).', type: String, format: 'date-time' }),
    (0, typeorm_1.Column)({ type: 'timestamptz', name: 'at_ts' }),
    __metadata("design:type", Date)
], PlatformHealthTransition.prototype, "atTs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Error summary (truncated 200 chars) — only set when to_status=down.', type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 200, name: 'error_summary', nullable: true }),
    __metadata("design:type", Object)
], PlatformHealthTransition.prototype, "errorSummary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Row insertion timestamp.', type: String, format: 'date-time' }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'created_at' }),
    __metadata("design:type", Date)
], PlatformHealthTransition.prototype, "createdAt", void 0);
exports.PlatformHealthTransition = PlatformHealthTransition = __decorate([
    (0, typeorm_1.Entity)('platform_health_transition'),
    (0, typeorm_1.Index)('idx_health_transition_at', ['atTs']),
    (0, typeorm_1.Index)('idx_health_transition_entity_at', ['entityId', 'atTs']),
    (0, typeorm_1.Check)(`from_status IN ('up','down','unknown')`),
    (0, typeorm_1.Check)(`to_status IN ('up','down')`)
], PlatformHealthTransition);
