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
exports.InternalPlatformEventPostBodyDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
// Matches KFEventEmitterV2's permissive regex: 2–3 dotted lowercase segments.
const EVENT_NAME_REGEX = /^[a-z][a-z_]*(?:\.[a-z][a-z_]*){1,2}$/;
class InternalPlatformEventPostBodyDTO {
    eventName;
    organizationId;
    actorUserId;
    payload;
    occurredAt;
}
exports.InternalPlatformEventPostBodyDTO = InternalPlatformEventPostBodyDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Dotted event name. Must be prefixed with the source service namespace (e.g., "token.budget.exceeded", "eval.run.completed").',
        example: 'token.budget.exceeded',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(EVENT_NAME_REGEX, { message: 'eventName must match <feature>.<action> or <feature>.<subject>.<action>' }),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], InternalPlatformEventPostBodyDTO.prototype, "eventName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid', nullable: true, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], InternalPlatformEventPostBodyDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid', nullable: true, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], InternalPlatformEventPostBodyDTO.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Object, description: 'Pre-redaction payload, ≤ 64 KB serialized.' }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], InternalPlatformEventPostBodyDTO.prototype, "payload", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time', description: 'When the event occurred. Must be within ±5min of svc clock.' }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], InternalPlatformEventPostBodyDTO.prototype, "occurredAt", void 0);
