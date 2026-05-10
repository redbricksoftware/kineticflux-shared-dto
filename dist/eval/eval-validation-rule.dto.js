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
exports.EvalValidationRulesDTO = exports.EvalPayloadJudgeConfigDTO = exports.EvalValidationRuleDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const eval_matcher_enum_1 = require("../shared/enums/eval-matcher.enum");
const eval_presence_enum_1 = require("../shared/enums/eval-presence.enum");
class EvalValidationRuleDTO {
    path;
    presence;
    matcher;
    expected;
    values;
    pattern;
    flags;
    jsonPathExpression;
    judgePrompt;
    judgeModel;
}
exports.EvalValidationRuleDTO = EvalValidationRuleDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'JSONPath into expectedArgs, e.g. "$.customer.email"' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "path", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: eval_presence_enum_1.EvalPresenceENUM }),
    (0, class_validator_1.IsEnum)(eval_presence_enum_1.EvalPresenceENUM),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "presence", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: eval_matcher_enum_1.EvalMatcherENUM }),
    (0, class_validator_1.IsEnum)(eval_matcher_enum_1.EvalMatcherENUM),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "matcher", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Expected value for EQUALS / ALLOW_NULL fallback' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EvalValidationRuleDTO.prototype, "expected", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Allowed values for ONE_OF', type: [Object] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], EvalValidationRuleDTO.prototype, "values", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Regex pattern for REGEX' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "pattern", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Regex flags for REGEX' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "flags", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'JSONPath query for JSONPATH_EQUALS' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "jsonPathExpression", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Override default judge prompt for LLM_JUDGE' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "judgePrompt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Override default judge model for LLM_JUDGE' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalValidationRuleDTO.prototype, "judgeModel", void 0);
class EvalPayloadJudgeConfigDTO {
    enabled;
    invokeWhen;
    judgePrompt;
    judgeModel;
}
exports.EvalPayloadJudgeConfigDTO = EvalPayloadJudgeConfigDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EvalPayloadJudgeConfigDTO.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['ALWAYS', 'ANY_FIELD_FAIL'] }),
    (0, class_validator_1.IsIn)(['ALWAYS', 'ANY_FIELD_FAIL']),
    __metadata("design:type", String)
], EvalPayloadJudgeConfigDTO.prototype, "invokeWhen", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalPayloadJudgeConfigDTO.prototype, "judgePrompt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EvalPayloadJudgeConfigDTO.prototype, "judgeModel", void 0);
class EvalValidationRulesDTO {
    toolNameMatcher;
    toolNameOneOf;
    fields;
    payloadJudge;
}
exports.EvalValidationRulesDTO = EvalValidationRulesDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: ['EQUALS', 'ONE_OF'], description: 'How to validate the tool name itself' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['EQUALS', 'ONE_OF']),
    __metadata("design:type", String)
], EvalValidationRulesDTO.prototype, "toolNameMatcher", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EvalValidationRulesDTO.prototype, "toolNameOneOf", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [EvalValidationRuleDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => EvalValidationRuleDTO),
    __metadata("design:type", Array)
], EvalValidationRulesDTO.prototype, "fields", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: EvalPayloadJudgeConfigDTO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => EvalPayloadJudgeConfigDTO),
    __metadata("design:type", EvalPayloadJudgeConfigDTO)
], EvalValidationRulesDTO.prototype, "payloadJudge", void 0);
