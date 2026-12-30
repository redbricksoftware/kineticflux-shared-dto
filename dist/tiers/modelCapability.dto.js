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
import { IsBoolean, IsInt, Min } from 'class-validator';
/** A model's declared capabilities (from the catalog of the token service). */
export class ModelCapabilityDTO {
    maxContextTokens;
    supportsToolCalling;
    supportsStructuredOutput;
    supportsStreaming;
    supportsVision;
}
__decorate([
    ApiProperty(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], ModelCapabilityDTO.prototype, "maxContextTokens", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ModelCapabilityDTO.prototype, "supportsToolCalling", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ModelCapabilityDTO.prototype, "supportsStructuredOutput", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ModelCapabilityDTO.prototype, "supportsStreaming", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ModelCapabilityDTO.prototype, "supportsVision", void 0);
