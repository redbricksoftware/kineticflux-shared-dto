"use strict";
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
exports.EvalTestCaseDTO = exports.EvalTestCaseToolDTO = exports.CloneEvalTestCaseDTO = exports.UpdateEvalTestCaseDTO = exports.CreateEvalTestCaseDTO = exports.EvalTestCaseToolInputDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const eval_input_type_enum_1 = require("../shared/enums/eval-input-type.enum");
const eval_validation_rule_dto_1 = require("./eval-validation-rule.dto");
class EvalTestCaseToolInputDTO {
    name;
    description;
    inputSchema;
    ordering;
}
exports.EvalTestCaseToolInputDTO = EvalTestCaseToolInputDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], EvalTestCaseToolInputDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    __metadata("design:type", String)
], EvalTestCaseToolInputDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'JSON Schema for the tool args', type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], EvalTestCaseToolInputDTO.prototype, "inputSchema", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 0 }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EvalTestCaseToolInputDTO.prototype, "ordering", void 0);
class CreateEvalTestCaseDTO {
    name;
    description;
    inputType;
    inputs;
    expectedToolName;
    expectedArgs;
    validationRules;
    payloadJudge;
    tags;
    enabled;
    tools;
}
exports.CreateEvalTestCaseDTO = CreateEvalTestCaseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateEvalTestCaseDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ maxLength: 2000 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateEvalTestCaseDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: eval_input_type_enum_1.EvalInputTypeENUM }),
    (0, class_validator_1.IsEnum)(eval_input_type_enum_1.EvalInputTypeENUM),
    __metadata("design:type", String)
], CreateEvalTestCaseDTO.prototype, "inputType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateEvalTestCaseDTO.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateEvalTestCaseDTO.prototype, "expectedToolName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateEvalTestCaseDTO.prototype, "expectedArgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: eval_validation_rule_dto_1.EvalValidationRulesDTO }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => eval_validation_rule_dto_1.EvalValidationRulesDTO),
    __metadata("design:type", eval_validation_rule_dto_1.EvalValidationRulesDTO)
], CreateEvalTestCaseDTO.prototype, "validationRules", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO),
    __metadata("design:type", eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO)
], CreateEvalTestCaseDTO.prototype, "payloadJudge", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateEvalTestCaseDTO.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateEvalTestCaseDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [EvalTestCaseToolInputDTO], minItems: 1 }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => EvalTestCaseToolInputDTO),
    __metadata("design:type", Array)
], CreateEvalTestCaseDTO.prototype, "tools", void 0);
class UpdateEvalTestCaseDTO {
    name;
    description;
    inputType;
    inputs;
    expectedToolName;
    expectedArgs;
    validationRules;
    payloadJudge;
    tags;
    enabled;
    tools;
}
exports.UpdateEvalTestCaseDTO = UpdateEvalTestCaseDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], UpdateEvalTestCaseDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ maxLength: 2000 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], UpdateEvalTestCaseDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: eval_input_type_enum_1.EvalInputTypeENUM }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(eval_input_type_enum_1.EvalInputTypeENUM),
    __metadata("design:type", String)
], UpdateEvalTestCaseDTO.prototype, "inputType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], UpdateEvalTestCaseDTO.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], UpdateEvalTestCaseDTO.prototype, "expectedToolName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], UpdateEvalTestCaseDTO.prototype, "expectedArgs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: eval_validation_rule_dto_1.EvalValidationRulesDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => eval_validation_rule_dto_1.EvalValidationRulesDTO),
    __metadata("design:type", eval_validation_rule_dto_1.EvalValidationRulesDTO)
], UpdateEvalTestCaseDTO.prototype, "validationRules", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO),
    __metadata("design:type", eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO)
], UpdateEvalTestCaseDTO.prototype, "payloadJudge", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], UpdateEvalTestCaseDTO.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateEvalTestCaseDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: [EvalTestCaseToolInputDTO],
        description: 'When provided, replaces the entire tool list (delete + insert).',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => EvalTestCaseToolInputDTO),
    __metadata("design:type", Array)
], UpdateEvalTestCaseDTO.prototype, "tools", void 0);
class CloneEvalTestCaseDTO {
    name;
}
exports.CloneEvalTestCaseDTO = CloneEvalTestCaseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CloneEvalTestCaseDTO.prototype, "name", void 0);
class EvalTestCaseToolDTO {
    id;
    testCaseId;
    name;
    description;
    inputSchema;
    ordering;
    static fromEntity(t) {
        return {
            id: t.id,
            testCaseId: t.testCaseId,
            name: t.name,
            description: t.description,
            inputSchema: t.inputSchema,
            ordering: t.ordering,
        };
    }
}
exports.EvalTestCaseToolDTO = EvalTestCaseToolDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], EvalTestCaseToolDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], EvalTestCaseToolDTO.prototype, "testCaseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 200 }),
    __metadata("design:type", String)
], EvalTestCaseToolDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalTestCaseToolDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], EvalTestCaseToolDTO.prototype, "inputSchema", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], EvalTestCaseToolDTO.prototype, "ordering", void 0);
class EvalTestCaseDTO {
    id;
    name;
    description;
    inputType;
    inputs;
    expectedToolName;
    expectedArgs;
    validationRules;
    payloadJudge;
    tags;
    enabled;
    createdBy;
    updatedBy;
    createdAt;
    updatedAt;
    tools;
    static fromEntity(tc) {
        return {
            id: tc.id,
            name: tc.name,
            description: tc.description,
            inputType: tc.inputType,
            inputs: tc.inputs,
            expectedToolName: tc.expectedToolName,
            expectedArgs: tc.expectedArgs,
            validationRules: tc.validationRules,
            payloadJudge: (tc.payloadJudge ?? null),
            tags: tc.tags,
            enabled: tc.enabled,
            createdBy: tc.createdBy,
            updatedBy: tc.updatedBy,
            createdAt: tc.createdAt.toISOString(),
            updatedAt: tc.updatedAt.toISOString(),
            tools: (tc.tools ?? []).map((t) => EvalTestCaseToolDTO.fromEntity(t)),
        };
    }
}
exports.EvalTestCaseDTO = EvalTestCaseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], EvalTestCaseDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalTestCaseDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], EvalTestCaseDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: eval_input_type_enum_1.EvalInputTypeENUM }),
    __metadata("design:type", String)
], EvalTestCaseDTO.prototype, "inputType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], EvalTestCaseDTO.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalTestCaseDTO.prototype, "expectedToolName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], EvalTestCaseDTO.prototype, "expectedArgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: eval_validation_rule_dto_1.EvalValidationRulesDTO }),
    __metadata("design:type", eval_validation_rule_dto_1.EvalValidationRulesDTO)
], EvalTestCaseDTO.prototype, "validationRules", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: eval_validation_rule_dto_1.EvalPayloadJudgeConfigDTO, nullable: true }),
    __metadata("design:type", Object)
], EvalTestCaseDTO.prototype, "payloadJudge", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], EvalTestCaseDTO.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], EvalTestCaseDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], EvalTestCaseDTO.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], EvalTestCaseDTO.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalTestCaseDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalTestCaseDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [EvalTestCaseToolDTO] }),
    __metadata("design:type", Array)
], EvalTestCaseDTO.prototype, "tools", void 0);
