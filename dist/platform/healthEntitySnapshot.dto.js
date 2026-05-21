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
exports.HealthEntitySnapshotDTO = void 0;
// shared-dto/src/platform/healthEntitySnapshot.dto.ts
const swagger_1 = require("@nestjs/swagger");
class HealthEntitySnapshotDTO {
    id;
    kind;
    displayName;
    status;
    lastCheckAt;
    lastTransitionAt;
    errorSummary;
    detail;
}
exports.HealthEntitySnapshotDTO = HealthEntitySnapshotDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stable entity id, e.g. "postgres-primary".', type: String }),
    __metadata("design:type", String)
], HealthEntitySnapshotDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Logical grouping.', enum: ['service', 'store'] }),
    __metadata("design:type", String)
], HealthEntitySnapshotDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable name for UI.', type: String }),
    __metadata("design:type", String)
], HealthEntitySnapshotDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current status.', enum: ['up', 'down', 'unknown'] }),
    __metadata("design:type", String)
], HealthEntitySnapshotDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When this entity was last probed (UTC). Null if never.', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], HealthEntitySnapshotDTO.prototype, "lastCheckAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When this entity last flipped status (UTC). Null if never.', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], HealthEntitySnapshotDTO.prototype, "lastTransitionAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Truncated error summary (≤200 chars). Only set when status=down.', type: String, nullable: true }),
    __metadata("design:type", Object)
], HealthEntitySnapshotDTO.prototype, "errorSummary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Runtime detail object (e.g., {workersAlive:3}). Not persisted; may be empty.', type: Object }),
    __metadata("design:type", Object)
], HealthEntitySnapshotDTO.prototype, "detail", void 0);
