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
exports.UpdateTestCaseDTO = exports.CreateTestCaseDTO = exports.TestCaseDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const enums_1 = require("../shared/enums");
const model_selection_dto_1 = require("./model-selection.dto");
class TestCaseDTO {
    id;
    name;
    description;
    systemPrompt;
    userPrompt;
    inputData;
    evalType;
    expectedJson;
    evalPrompt;
    models;
    fieldOverrides;
    tags;
    enabled;
    createdBy;
    updatedBy;
    createdAt;
    updatedAt;
}
exports.TestCaseDTO = TestCaseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], TestCaseDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "systemPrompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "userPrompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "inputData", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.EvalTypeENUM }),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "evalType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], TestCaseDTO.prototype, "expectedJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], TestCaseDTO.prototype, "evalPrompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [model_selection_dto_1.ModelSelectionDTO] }),
    __metadata("design:type", Array)
], TestCaseDTO.prototype, "models", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], TestCaseDTO.prototype, "fieldOverrides", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], TestCaseDTO.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], TestCaseDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], TestCaseDTO.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], TestCaseDTO.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], TestCaseDTO.prototype, "updatedAt", void 0);
class CreateTestCaseDTO {
    name;
    description;
    systemPrompt;
    userPrompt;
    inputData;
    evalType;
    expectedJson;
    evalPrompt;
    models;
    fieldOverrides;
    tags;
    enabled;
}
exports.CreateTestCaseDTO = CreateTestCaseDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20000),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "systemPrompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20000),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "userPrompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50000),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "inputData", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.EvalTypeENUM }),
    (0, class_validator_1.IsEnum)(enums_1.EvalTypeENUM),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "evalType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateTestCaseDTO.prototype, "expectedJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20000),
    __metadata("design:type", String)
], CreateTestCaseDTO.prototype, "evalPrompt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [model_selection_dto_1.ModelSelectionDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => model_selection_dto_1.ModelSelectionDTO),
    __metadata("design:type", Array)
], CreateTestCaseDTO.prototype, "models", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateTestCaseDTO.prototype, "fieldOverrides", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateTestCaseDTO.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTestCaseDTO.prototype, "enabled", void 0);
class UpdateTestCaseDTO {
    name;
    description;
    systemPrompt;
    userPrompt;
    inputData;
    evalType;
    expectedJson;
    evalPrompt;
    models;
    fieldOverrides;
    tags;
    enabled;
}
exports.UpdateTestCaseDTO = UpdateTestCaseDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20000),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "systemPrompt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20000),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "userPrompt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50000),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "inputData", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: enums_1.EvalTypeENUM }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(enums_1.EvalTypeENUM),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "evalType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateTestCaseDTO.prototype, "expectedJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20000),
    __metadata("design:type", String)
], UpdateTestCaseDTO.prototype, "evalPrompt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [model_selection_dto_1.ModelSelectionDTO] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => model_selection_dto_1.ModelSelectionDTO),
    __metadata("design:type", Array)
], UpdateTestCaseDTO.prototype, "models", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateTestCaseDTO.prototype, "fieldOverrides", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], UpdateTestCaseDTO.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateTestCaseDTO.prototype, "enabled", void 0);
