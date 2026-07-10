var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { ModelCapabilityDTO } from './modelCapability.dto.js';
/** Runner→svc request needs used for the request-need gate (no credentials on the wire). */
export class ResolveTierRequestDTO {
    tierKey;
    versionPin;
    needsTools;
    needsVision;
    needsStructuredOutput;
    estimatedPromptTokens;
}
__decorate([
    ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }),
    IsEnum(TierKeyENUM),
    __metadata("design:type", String)
], ResolveTierRequestDTO.prototype, "tierKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Version pin; omit for latest PUBLISHED.' }),
    IsOptional(),
    IsString(),
    MaxLength(16),
    __metadata("design:type", String)
], ResolveTierRequestDTO.prototype, "versionPin", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ResolveTierRequestDTO.prototype, "needsTools", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ResolveTierRequestDTO.prototype, "needsVision", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ResolveTierRequestDTO.prototype, "needsStructuredOutput", void 0);
__decorate([
    ApiProperty({ description: 'Conservative estimated prompt tokens.' }),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], ResolveTierRequestDTO.prototype, "estimatedPromptTokens", void 0);
/** One resolved candidate handed to the worker: capabilities + JIT KF credential. */
export class ResolvedCandidateDTO {
    provider;
    modelSlug;
    config;
    capabilities;
    /** Discriminated LLM credential (api_key | aws). Redacted everywhere but the worker call boundary. */
    credential;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ResolvedCandidateDTO.prototype, "provider", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ResolvedCandidateDTO.prototype, "modelSlug", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Object)
], ResolvedCandidateDTO.prototype, "config", void 0);
__decorate([
    ApiProperty({ type: ModelCapabilityDTO }),
    __metadata("design:type", ModelCapabilityDTO)
], ResolvedCandidateDTO.prototype, "capabilities", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Object)
], ResolvedCandidateDTO.prototype, "credential", void 0);
export class ResolveTierResponseDTO {
    tierKey;
    tierVersion;
    candidates;
}
__decorate([
    ApiProperty({ enum: TierKeyENUM, enumName: 'TierKeyENUM' }),
    __metadata("design:type", String)
], ResolveTierResponseDTO.prototype, "tierKey", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], ResolveTierResponseDTO.prototype, "tierVersion", void 0);
__decorate([
    ApiProperty({ type: [ResolvedCandidateDTO] }),
    __metadata("design:type", Array)
], ResolveTierResponseDTO.prototype, "candidates", void 0);
