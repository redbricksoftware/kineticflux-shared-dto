"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransformStepJsDTO = exports.TransformStepBuiltinDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const builtin_op_enum_1 = require("./builtin-op.enum");
const maxJsonSize_validator_1 = require("../../shared/validators/maxJsonSize.validator");
class TransformStepBuiltinDTO {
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
exports.TransformStepBuiltinDTO = TransformStepBuiltinDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['builtin'] }),
    (0, class_validator_1.Equals)('builtin'),
    __metadata("design:type", String)
], TransformStepBuiltinDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: builtin_op_enum_1.BuiltinOpENUM, enumName: 'BuiltinOpENUM' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], TransformStepBuiltinDTO.prototype, "op", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(8 * 1024),
    __metadata("design:type", Object)
], TransformStepBuiltinDTO.prototype, "args", void 0);
class TransformStepJsDTO {
    kind;
    /** Single-expression JavaScript body. Must `return` a value. Bindings: `value`, `$source`. */
    source;
}
exports.TransformStepJsDTO = TransformStepJsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['js'] }),
    (0, class_validator_1.Equals)('js'),
    __metadata("design:type", String)
], TransformStepJsDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'JS expression body. Bindings: value, $source. Capped at 4096 chars.', type: String, maxLength: 4096 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4096),
    __metadata("design:type", String)
], TransformStepJsDTO.prototype, "source", void 0);
