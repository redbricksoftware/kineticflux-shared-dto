// shared-dto/src/components/data-mapper/transform-step.dto.ts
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
import { Equals, IsEnum, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { BuiltinOpENUM } from './builtin-op.enum.js';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';
export class TransformStepBuiltinDTO {
    kind;
    op;
    /**
     * Op-specific args. Validated by the runtime against the op's expected
     * args shape; invalid args fail at save time AND at run time.
     *
     * Examples:
     *  - IF_BLANK: { replacement: string }
     *  - DEFAULT: { value: unknown }
     *  - PARSE_DATE: { format?: string }
     *  - FORMAT_DATE: { format: string }
     *  - REGEX_REPLACE: { pattern: string; flags?: string; replacement: string }
     *  - TRIM, LOWERCASE, UPPERCASE, PARSE_NUMBER: no args
     */
    args;
}
__decorate([
    ApiProperty({ enum: ['builtin'] }),
    Equals('builtin'),
    __metadata("design:type", String)
], TransformStepBuiltinDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({ enum: BuiltinOpENUM, enumName: 'BuiltinOpENUM' }),
    IsEnum(BuiltinOpENUM),
    __metadata("design:type", String)
], TransformStepBuiltinDTO.prototype, "op", void 0);
__decorate([
    ApiPropertyOptional({ type: 'object', additionalProperties: true }),
    IsOptional(),
    IsObject(),
    MaxJsonSize(8 * 1024),
    __metadata("design:type", Object)
], TransformStepBuiltinDTO.prototype, "args", void 0);
export class TransformStepJsDTO {
    kind;
    /** Single-expression JavaScript body. Must `return` a value. Bindings: `value`, `$source`. */
    source;
}
__decorate([
    ApiProperty({ enum: ['js'] }),
    Equals('js'),
    __metadata("design:type", String)
], TransformStepJsDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({ description: 'JS expression body. Bindings: value, $source. Capped at 10000 chars.', type: String, maxLength: 10_000 }),
    IsString()
    // Same limit as the runner's JS sandbox (JS_TRANSFORM_SOURCE_MAX).
    ,
    MaxLength(10_000),
    __metadata("design:type", String)
], TransformStepJsDTO.prototype, "source", void 0);
