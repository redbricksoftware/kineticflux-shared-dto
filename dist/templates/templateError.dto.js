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
export class TemplateStaleResponseDTO {
    code;
    currentLockVersion;
    yourLockVersion;
    latestUpdatedAt;
    lastUpdatedByUserId;
}
__decorate([
    ApiProperty({ enum: ['TEMPLATE_STALE'] }),
    __metadata("design:type", String)
], TemplateStaleResponseDTO.prototype, "code", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], TemplateStaleResponseDTO.prototype, "currentLockVersion", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], TemplateStaleResponseDTO.prototype, "yourLockVersion", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], TemplateStaleResponseDTO.prototype, "latestUpdatedAt", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], TemplateStaleResponseDTO.prototype, "lastUpdatedByUserId", void 0);
export class ZodIssueDTO {
    path;
    message;
    code;
}
__decorate([
    ApiProperty({ type: [String] }),
    __metadata("design:type", Array)
], ZodIssueDTO.prototype, "path", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ZodIssueDTO.prototype, "message", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ZodIssueDTO.prototype, "code", void 0);
export class NodeValidationFailedResponseDTO {
    code;
    nodeId;
    fieldName;
    zodIssues;
}
__decorate([
    ApiProperty({ enum: ['NODE_VALIDATION_FAILED'] }),
    __metadata("design:type", String)
], NodeValidationFailedResponseDTO.prototype, "code", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], NodeValidationFailedResponseDTO.prototype, "nodeId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    __metadata("design:type", Object)
], NodeValidationFailedResponseDTO.prototype, "fieldName", void 0);
__decorate([
    ApiProperty({ type: () => [ZodIssueDTO] }),
    __metadata("design:type", Array)
], NodeValidationFailedResponseDTO.prototype, "zodIssues", void 0);
