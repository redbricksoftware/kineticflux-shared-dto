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
exports.PlatformEventLogListDTO = exports.PlatformEventLogDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class PlatformEventLogDTO {
    id;
    occurredAt;
    eventName;
    organizationId;
    organization;
    actorUserId;
    actor;
    redactionStatus;
    payload;
    impersonationSessionId;
}
exports.PlatformEventLogDTO = PlatformEventLogDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformEventLogDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], PlatformEventLogDTO.prototype, "occurredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], PlatformEventLogDTO.prototype, "eventName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLogDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLogDTO.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLogDTO.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLogDTO.prototype, "actor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['redacted', 'unredacted_safe', 'dropped'] }),
    __metadata("design:type", String)
], PlatformEventLogDTO.prototype, "redactionStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Object }),
    __metadata("design:type", Object)
], PlatformEventLogDTO.prototype, "payload", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLogDTO.prototype, "impersonationSessionId", void 0);
class PlatformEventLogListDTO {
    items;
    nextCursor;
}
exports.PlatformEventLogListDTO = PlatformEventLogListDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PlatformEventLogDTO] }),
    __metadata("design:type", Array)
], PlatformEventLogListDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformEventLogListDTO.prototype, "nextCursor", void 0);
