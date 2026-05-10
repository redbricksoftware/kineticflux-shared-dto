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
exports.EvalTestCase = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const eval_input_type_enum_1 = require("../shared/enums/eval-input-type.enum");
const eval_test_case_tool_entity_1 = require("./eval-test-case-tool.entity");
let EvalTestCase = class EvalTestCase {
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
};
exports.EvalTestCase = EvalTestCase;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, typeorm_1.PrimaryColumn)({ type: 'uuid' }),
    __metadata("design:type", String)
], EvalTestCase.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 200 }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 200 }),
    __metadata("design:type", String)
], EvalTestCase.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: eval_input_type_enum_1.EvalInputTypeENUM }),
    (0, typeorm_1.Column)({ type: 'enum', enum: eval_input_type_enum_1.EvalInputTypeENUM }),
    __metadata("design:type", String)
], EvalTestCase.prototype, "inputType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'JSON object for inputType=JSON, or { text: string } for TEXT', type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 200 }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 200 }),
    __metadata("design:type", String)
], EvalTestCase.prototype, "expectedToolName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Expected MCP tool args object', type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "expectedArgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Per-field validation rules envelope (see spec §6)', type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "validationRules", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional payload-level judge fallback config', type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "payloadJudge", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    (0, typeorm_1.Column)({ type: 'text', array: true, default: () => "'{}'::text[]" }),
    __metadata("design:type", Array)
], EvalTestCase.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EvalTestCase.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User ID who created this test case' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User ID who last updated this test case' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EvalTestCase.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], EvalTestCase.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], EvalTestCase.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => eval_test_case_tool_entity_1.EvalTestCaseTool, (tool) => tool.testCase, { cascade: ['insert', 'update'] }),
    __metadata("design:type", Array)
], EvalTestCase.prototype, "tools", void 0);
exports.EvalTestCase = EvalTestCase = __decorate([
    (0, typeorm_1.Entity)('test_cases'),
    (0, typeorm_1.Index)('IDX_test_cases_name', ['name'], { unique: true }),
    (0, typeorm_1.Index)('IDX_test_cases_enabled_tags', ['enabled', 'tags'])
], EvalTestCase);
