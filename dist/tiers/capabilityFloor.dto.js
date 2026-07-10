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
/** The minimum capability every candidate in a tier-version must meet (validated at publish). */
export class CapabilityFloorDTO {
    minContextTokens;
    requiresToolCalling;
    requiresStructuredOutput;
    requiresStreaming;
    requiresVision;
}
__decorate([
    ApiProperty({ description: 'Minimum guaranteed context window (tokens).' }),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CapabilityFloorDTO.prototype, "minContextTokens", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CapabilityFloorDTO.prototype, "requiresToolCalling", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CapabilityFloorDTO.prototype, "requiresStructuredOutput", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CapabilityFloorDTO.prototype, "requiresStreaming", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CapabilityFloorDTO.prototype, "requiresVision", void 0);
