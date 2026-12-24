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
import { IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidatorConstraint, Validate } from 'class-validator';
import { PATH_REGEX, PATH_REGEX_MESSAGE } from './field-mapping.dto.js';
/**
 * shared-dto-03-F1: The previous dual-@ValidateIf pattern was broken — class-validator
 * AND-combines every @ValidateIf on a property, so `bindings !== 'wholePayload'` AND
 * `bindings === 'wholePayload'` can never both be true, making the AND always false and
 * skipping ALL validators. Replaced with a single custom constraint that validates both
 * branches correctly.
 */
let IsBindingsConstraint = class IsBindingsConstraint {
    validate(value, _args) {
        if (value === 'wholePayload')
            return true;
        if (Array.isArray(value) && value.every((v) => typeof v === 'string' && PATH_REGEX.test(v)))
            return true;
        return false;
    }
    defaultMessage(_args) {
        return `bindings must be the literal 'wholePayload' or an array of field paths, each of which ${PATH_REGEX_MESSAGE}`;
    }
};
IsBindingsConstraint = __decorate([
    ValidatorConstraint({ name: 'isBindings', async: false })
], IsBindingsConstraint);
export { IsBindingsConstraint };
export class AiConfigDTO {
    prompt;
    /**
     * Either the literal string `'wholePayload'` (send the entire source object) or
     * an array of field-path strings to extract before sending.
     */
    bindings;
    /** @deprecated Has no effect: the model is that of the connected step. Accepted because saved flows hold it. (shared-dto-003-06) */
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
    Validate(IsBindingsConstraint),
    __metadata("design:type", Object)
], AiConfigDTO.prototype, "bindings", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 128, deprecated: true }),
    IsOptional(),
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
