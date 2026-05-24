"use strict";
// shared-dto/src/components/data-mapper/dynamic-field.dto.ts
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
exports.DynamicFieldDTO = exports.DynamicFieldJsConfigDTO = exports.DynamicFieldTemplateConfigDTO = exports.LlmFieldConfigDTO = exports.TemplateTokenFieldRefDTO = exports.TemplateTokenLiteralDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
// ---------------------------------------------------------------------------
// Template token types
// ---------------------------------------------------------------------------
class TemplateTokenLiteralDTO {
    kind;
    value;
}
exports.TemplateTokenLiteralDTO = TemplateTokenLiteralDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['literal'] }),
    (0, class_validator_1.Equals)('literal'),
    __metadata("design:type", String)
], TemplateTokenLiteralDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 4096 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4096),
    __metadata("design:type", String)
], TemplateTokenLiteralDTO.prototype, "value", void 0);
class TemplateTokenFieldRefDTO {
    kind;
    path;
}
exports.TemplateTokenFieldRefDTO = TemplateTokenFieldRefDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['fieldRef'] }),
    (0, class_validator_1.Equals)('fieldRef'),
    __metadata("design:type", String)
], TemplateTokenFieldRefDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 512 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(512),
    __metadata("design:type", String)
], TemplateTokenFieldRefDTO.prototype, "path", void 0);
// ---------------------------------------------------------------------------
// LLM field config
// ---------------------------------------------------------------------------
class LlmFieldConfigDTO {
    prompt;
    bindings;
    model;
    temperature;
}
exports.LlmFieldConfigDTO = LlmFieldConfigDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 8192 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(8192),
    __metadata("design:type", String)
], LlmFieldConfigDTO.prototype, "prompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], LlmFieldConfigDTO.prototype, "bindings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 128 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], LlmFieldConfigDTO.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minimum: 0, maximum: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], LlmFieldConfigDTO.prototype, "temperature", void 0);
// ---------------------------------------------------------------------------
// Dynamic field sub-configs
// ---------------------------------------------------------------------------
class DynamicFieldTemplateConfigDTO {
    tokens;
}
exports.DynamicFieldTemplateConfigDTO = DynamicFieldTemplateConfigDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [Object], description: 'Ordered token list (literals + field refs)' }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    __metadata("design:type", Array)
], DynamicFieldTemplateConfigDTO.prototype, "tokens", void 0);
class DynamicFieldJsConfigDTO {
    source;
}
exports.DynamicFieldJsConfigDTO = DynamicFieldJsConfigDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 4096, description: 'Single-expression JS body. Bindings: $source, $fields.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4096),
    __metadata("design:type", String)
], DynamicFieldJsConfigDTO.prototype, "source", void 0);
// ---------------------------------------------------------------------------
// DynamicFieldDTO
// ---------------------------------------------------------------------------
class DynamicFieldDTO {
    /** Stable client-generated identifier. */
    id;
    name;
    /** JSONPath scope under which this field is evaluated. '$' = root. */
    scope;
    outputType;
    kind;
    template;
    js;
    llm;
}
exports.DynamicFieldDTO = DynamicFieldDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 128 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 256 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(256),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "scope", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['string', 'number', 'boolean'] }),
    (0, class_validator_1.IsIn)(['string', 'number', 'boolean']),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "outputType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['template', 'js', 'llm'] }),
    (0, class_validator_1.IsIn)(['template', 'js', 'llm']),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: () => DynamicFieldTemplateConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => DynamicFieldTemplateConfigDTO),
    __metadata("design:type", DynamicFieldTemplateConfigDTO)
], DynamicFieldDTO.prototype, "template", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: () => DynamicFieldJsConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => DynamicFieldJsConfigDTO),
    __metadata("design:type", DynamicFieldJsConfigDTO)
], DynamicFieldDTO.prototype, "js", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: () => LlmFieldConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => LlmFieldConfigDTO),
    __metadata("design:type", LlmFieldConfigDTO)
], DynamicFieldDTO.prototype, "llm", void 0);
