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
exports.HealthTransitionDTO = void 0;
// shared-dto/src/platform/healthTransition.dto.ts
const swagger_1 = require("@nestjs/swagger");
class HealthTransitionDTO {
    id;
    entityId;
    fromStatus;
    toStatus;
    atTs;
    errorSummary;
}
exports.HealthTransitionDTO = HealthTransitionDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], HealthTransitionDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], HealthTransitionDTO.prototype, "entityId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['up', 'down', 'unknown'] }),
    __metadata("design:type", String)
], HealthTransitionDTO.prototype, "fromStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['up', 'down'] }),
    __metadata("design:type", String)
], HealthTransitionDTO.prototype, "toStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], HealthTransitionDTO.prototype, "atTs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], HealthTransitionDTO.prototype, "errorSummary", void 0);
