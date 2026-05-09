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
exports.NodeValidationFailedResponseDTO = exports.ZodIssueDTO = exports.TemplateStaleResponseDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class TemplateStaleResponseDTO {
    code;
    currentLockVersion;
    yourLockVersion;
    latestUpdatedAt;
    lastUpdatedByUserId;
}
exports.TemplateStaleResponseDTO = TemplateStaleResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['TEMPLATE_STALE'] }),
    __metadata("design:type", String)
], TemplateStaleResponseDTO.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TemplateStaleResponseDTO.prototype, "currentLockVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TemplateStaleResponseDTO.prototype, "yourLockVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], TemplateStaleResponseDTO.prototype, "latestUpdatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Object)
], TemplateStaleResponseDTO.prototype, "lastUpdatedByUserId", void 0);
class ZodIssueDTO {
    path;
    message;
    code;
}
exports.ZodIssueDTO = ZodIssueDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Array)
], ZodIssueDTO.prototype, "path", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ZodIssueDTO.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ZodIssueDTO.prototype, "code", void 0);
class NodeValidationFailedResponseDTO {
    code;
    nodeId;
    fieldName;
    zodIssues;
}
exports.NodeValidationFailedResponseDTO = NodeValidationFailedResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['NODE_VALIDATION_FAILED'] }),
    __metadata("design:type", String)
], NodeValidationFailedResponseDTO.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], NodeValidationFailedResponseDTO.prototype, "nodeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Object)
], NodeValidationFailedResponseDTO.prototype, "fieldName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [ZodIssueDTO] }),
    __metadata("design:type", Array)
], NodeValidationFailedResponseDTO.prototype, "zodIssues", void 0);
