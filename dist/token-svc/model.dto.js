var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { OmitType, PartialType, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, IsUUID, Length, Matches } from 'class-validator';
export class CreateModelDTO {
    llmId;
    slug;
    displayName;
}
__decorate([
    ApiProperty({ description: 'Owning LLM id.', type: String, format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], CreateModelDTO.prototype, "llmId", void 0);
__decorate([
    ApiProperty({ description: 'Model slug (unique within an LLM).', example: 'claude-sonnet-4-6', type: String, minLength: 1, maxLength: 200 }),
    IsString(),
    Length(1, 200),
    Matches(/^[a-z0-9._-]+$/),
    __metadata("design:type", String)
], CreateModelDTO.prototype, "slug", void 0);
__decorate([
    ApiProperty({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String, minLength: 1, maxLength: 200 }),
    IsString(),
    Length(1, 200),
    __metadata("design:type", String)
], CreateModelDTO.prototype, "displayName", void 0);
/**
 * Patch DTO for an existing model. Identity fields (llmId, slug) are omitted
 * because a model cannot be reassigned to a different LLM or renamed after creation.
 */
export class UpdateModelDTO extends PartialType(OmitType(CreateModelDTO, ['llmId', 'slug'])) {
}
export class ModelRowDTO {
    id;
    llmId;
    slug;
    displayName;
    isActive;
    retiredAt;
}
__decorate([
    ApiProperty({ description: 'Model id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'Owning LLM id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "llmId", void 0);
__decorate([
    ApiProperty({ description: 'Model slug.', example: 'claude-sonnet-4-6', type: String }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "slug", void 0);
__decorate([
    ApiProperty({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "displayName", void 0);
__decorate([
    ApiProperty({ description: 'When false the model is hidden from new pickers.', example: true, type: Boolean }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ModelRowDTO.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Retirement timestamp.', type: String, format: 'date-time', nullable: true }),
    IsOptional(),
    __metadata("design:type", Object)
], ModelRowDTO.prototype, "retiredAt", void 0);
