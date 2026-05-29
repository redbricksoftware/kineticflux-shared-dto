// shared-dto/src/components/data-mapper/ai-config.dto.ts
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
import { IsArray, IsIn, IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidateIf } from 'class-validator';
export class AiConfigDTO {
    prompt;
    /**
     * Either the literal string `'wholePayload'` (send the entire source object) or
     * an array of field-path strings to extract before sending.
     */
    bindings;
    model;
    temperature;
}
__decorate([
    ApiProperty({ maxLength: 16384, description: 'System / user prompt injected alongside the source payload.' }),
    IsString(),
    MaxLength(16384),
    __metadata("design:type", String)
], AiConfigDTO.prototype, "prompt", void 0);
__decorate([
    ApiProperty({
        oneOf: [{ type: 'string', enum: ['wholePayload'] }, { type: 'array', items: { type: 'string' } }],
        description: "'wholePayload' or an array of field paths to include in the AI context",
    }),
    ValidateIf((o) => o.bindings !== 'wholePayload'),
    IsArray(),
    IsString({ each: true }),
    ValidateIf((o) => o.bindings === 'wholePayload'),
    IsIn(['wholePayload']),
    __metadata("design:type", Object)
], AiConfigDTO.prototype, "bindings", void 0);
__decorate([
    ApiProperty({ maxLength: 128, description: 'Model identifier passed to the LLM connector.' }),
    IsString(),
    MaxLength(128),
    __metadata("design:type", String)
], AiConfigDTO.prototype, "model", void 0);
__decorate([
    ApiPropertyOptional({ minimum: 0, maximum: 1, description: 'Sampling temperature (0 = deterministic, 1 = max creativity).' }),
    IsOptional(),
    IsNumber(),
    Min(0),
    Max(1),
    __metadata("design:type", Number)
], AiConfigDTO.prototype, "temperature", void 0);
