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
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { Equals, IsArray, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, ValidateIf, ValidateNested, } from 'class-validator';
import { FIELD_REF_REGEX, FIELD_REF_REGEX_MESSAGE, SCOPE_REGEX, SCOPE_REGEX_MESSAGE } from './field-mapping.dto.js';
// ---------------------------------------------------------------------------
// Template token types
// ---------------------------------------------------------------------------
export class TemplateTokenLiteralDTO {
    kind;
    value;
}
__decorate([
    ApiProperty({ enum: ['literal'] }),
    Equals('literal'),
    __metadata("design:type", String)
], TemplateTokenLiteralDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({ maxLength: 4096 }),
    IsString(),
    MaxLength(4096),
    __metadata("design:type", String)
], TemplateTokenLiteralDTO.prototype, "value", void 0);
export class TemplateTokenFieldRefDTO {
    kind;
    path;
}
__decorate([
    ApiProperty({ enum: ['fieldRef'] }),
    Equals('fieldRef'),
    __metadata("design:type", String)
], TemplateTokenFieldRefDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({ maxLength: 512 }),
    IsString(),
    MaxLength(512),
    Matches(FIELD_REF_REGEX, { message: `path ${FIELD_REF_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], TemplateTokenFieldRefDTO.prototype, "path", void 0);
// ---------------------------------------------------------------------------
// LLM field config
// ---------------------------------------------------------------------------
export class LlmFieldConfigDTO {
    prompt;
    bindings;
    /** @deprecated Has no effect: the model is that of the connected step. Accepted because saved flows hold it. (shared-dto-003-06) */
    model;
    temperature;
}
__decorate([
    ApiProperty({ maxLength: 8192 }),
    IsString(),
    MaxLength(8192),
    __metadata("design:type", String)
], LlmFieldConfigDTO.prototype, "prompt", void 0);
__decorate([
    ApiProperty({ type: [String] }),
    IsArray(),
    IsString({ each: true }),
    Matches(FIELD_REF_REGEX, { each: true, message: `each binding ${FIELD_REF_REGEX_MESSAGE}` }),
    __metadata("design:type", Array)
], LlmFieldConfigDTO.prototype, "bindings", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 128, deprecated: true }),
    IsOptional(),
    IsString(),
    MaxLength(128),
    __metadata("design:type", String)
], LlmFieldConfigDTO.prototype, "model", void 0);
__decorate([
    ApiPropertyOptional({ minimum: 0, maximum: 1 }),
    IsOptional(),
    IsNumber(),
    Min(0),
    Max(1),
    __metadata("design:type", Number)
], LlmFieldConfigDTO.prototype, "temperature", void 0);
// ---------------------------------------------------------------------------
// Dynamic field sub-configs
// ---------------------------------------------------------------------------
export class DynamicFieldTemplateConfigDTO {
    tokens;
}
__decorate([
    ApiProperty({
        description: 'Ordered token list (literals + field refs). Each element is discriminated by `kind`: "literal" (TemplateTokenLiteralDTO) or "fieldRef" (TemplateTokenFieldRefDTO).',
        type: 'array',
        items: {
            oneOf: [
                { $ref: '#/components/schemas/TemplateTokenLiteralDTO' },
                { $ref: '#/components/schemas/TemplateTokenFieldRefDTO' },
            ],
            discriminator: { propertyName: 'kind' },
        },
    }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => Object, {
        discriminator: {
            property: 'kind',
            subTypes: [
                { name: 'literal', value: TemplateTokenLiteralDTO },
                { name: 'fieldRef', value: TemplateTokenFieldRefDTO },
            ],
        },
        keepDiscriminatorProperty: true,
    }),
    __metadata("design:type", Array)
], DynamicFieldTemplateConfigDTO.prototype, "tokens", void 0);
export class DynamicFieldJsConfigDTO {
    source;
}
__decorate([
    ApiProperty({ maxLength: 4096, description: 'Single-expression JS body. Bindings: $source, $fields.' }),
    IsString(),
    MaxLength(4096),
    __metadata("design:type", String)
], DynamicFieldJsConfigDTO.prototype, "source", void 0);
// ---------------------------------------------------------------------------
// DynamicFieldDTO
// ---------------------------------------------------------------------------
export class DynamicFieldDTO {
    /** Stable client-generated identifier. */
    id;
    name;
    /** JSONPath scope under which this field is evaluated. '$' = root, '$.items[]' = each element of an array. */
    scope;
    outputType;
    kind;
    template;
    js;
    llm;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ maxLength: 128 }),
    IsString(),
    MaxLength(128),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({ maxLength: 256 }),
    IsString(),
    MaxLength(256),
    Matches(SCOPE_REGEX, { message: `scope ${SCOPE_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "scope", void 0);
__decorate([
    ApiProperty({ enum: ['string', 'number', 'boolean'] }),
    IsIn(['string', 'number', 'boolean']),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "outputType", void 0);
__decorate([
    ApiProperty({ enum: ['template', 'js', 'llm'] }),
    IsIn(['template', 'js', 'llm']),
    __metadata("design:type", String)
], DynamicFieldDTO.prototype, "kind", void 0);
__decorate([
    ApiPropertyOptional({ type: () => DynamicFieldTemplateConfigDTO }),
    ValidateIf((o) => o.kind === 'template'),
    IsNotEmpty(),
    ValidateNested(),
    Type(() => DynamicFieldTemplateConfigDTO),
    __metadata("design:type", DynamicFieldTemplateConfigDTO)
], DynamicFieldDTO.prototype, "template", void 0);
__decorate([
    ApiPropertyOptional({ type: () => DynamicFieldJsConfigDTO }),
    ValidateIf((o) => o.kind === 'js'),
    IsNotEmpty(),
    ValidateNested(),
    Type(() => DynamicFieldJsConfigDTO),
    __metadata("design:type", DynamicFieldJsConfigDTO)
], DynamicFieldDTO.prototype, "js", void 0);
__decorate([
    ApiPropertyOptional({ type: () => LlmFieldConfigDTO }),
    ValidateIf((o) => o.kind === 'llm'),
    IsNotEmpty(),
    ValidateNested(),
    Type(() => LlmFieldConfigDTO),
    __metadata("design:type", LlmFieldConfigDTO)
], DynamicFieldDTO.prototype, "llm", void 0);
