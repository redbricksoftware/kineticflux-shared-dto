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
exports.EvalTestCaseTool = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const eval_test_case_entity_1 = require("./eval-test-case.entity");
let EvalTestCaseTool = class EvalTestCaseTool {
    id;
    testCaseId;
    testCase;
    name;
    description;
    inputSchema;
    ordering;
};
exports.EvalTestCaseTool = EvalTestCaseTool;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, typeorm_1.PrimaryColumn)({ type: 'uuid' }),
    __metadata("design:type", String)
], EvalTestCaseTool.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], EvalTestCaseTool.prototype, "testCaseId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => eval_test_case_entity_1.EvalTestCase, (tc) => tc.tools, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'testCaseId' }),
    __metadata("design:type", eval_test_case_entity_1.EvalTestCase)
], EvalTestCaseTool.prototype, "testCase", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 200, description: 'Tool name surfaced via MCP tools/list' }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 200 }),
    __metadata("design:type", String)
], EvalTestCaseTool.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Description shown to the LLM' }),
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], EvalTestCaseTool.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'JSON Schema for the tool args', type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", Object)
], EvalTestCaseTool.prototype, "inputSchema", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Stable display order' }),
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EvalTestCaseTool.prototype, "ordering", void 0);
exports.EvalTestCaseTool = EvalTestCaseTool = __decorate([
    (0, typeorm_1.Entity)('test_case_tools'),
    (0, typeorm_1.Index)('IDX_test_case_tools_unique_name', ['testCaseId', 'name'], { unique: true })
], EvalTestCaseTool);
