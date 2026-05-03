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
exports.UpdateFlowDTO = exports.CreateFlowDTO = exports.Flow = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const template_entity_1 = require("../templates/template.entity");
let Flow = class Flow {
    flowId;
    organizationId;
    organization;
    name;
    data;
    isActive;
    basedOnTemplateId;
    basedOnTemplate;
    standardFields;
};
exports.Flow = Flow;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Flow.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Flow.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Flow.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Flow.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'jsonb',
        nullable: false,
        default: () => `'{"nodes":[],"edges":[],"viewport":{"x":0,"y":0,"zoom":1}}'`,
    }),
    __metadata("design:type", Object)
], Flow.prototype, "data", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "basedOnTemplateId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => template_entity_1.Template, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'basedOnTemplateId', referencedColumnName: 'templateId' }),
    __metadata("design:type", Object)
], Flow.prototype, "basedOnTemplate", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Flow.prototype, "standardFields", void 0);
exports.Flow = Flow = __decorate([
    (0, typeorm_1.Entity)('Flows')
], Flow);
class CreateFlowDTO {
    /**
     * Optional in the wire body. The org-scoped POST route
     * `/organizations/:orgId/flows` derives organizationId from the path; this
     * field exists for backwards-compat callers that send it explicitly. When
     * present, the controller asserts it matches the path orgId (400 on mismatch).
     */
    organizationId;
    name;
    data;
    basedOnTemplateId;
}
exports.CreateFlowDTO = CreateFlowDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Owning organization', format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable flow name' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ReactFlow graph definition: { nodes, edges, viewport }. Defaults to empty graph.',
        example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateFlowDTO.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid', description: 'Source template (lineage). Set on clone-from-template; immutable thereafter.' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "basedOnTemplateId", void 0);
class UpdateFlowDTO {
    name;
    data;
    isActive;
}
exports.UpdateFlowDTO = UpdateFlowDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Human-readable flow name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ReactFlow graph definition: { nodes, edges, viewport }.' }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the flow is active' }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateFlowDTO.prototype, "isActive", void 0);
