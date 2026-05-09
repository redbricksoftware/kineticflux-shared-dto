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
exports.FlowRowDTO = exports.UpdateFlowDTO = exports.CreateFlowDTO = exports.Flow = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const user_entity_1 = require("../auth/user.entity");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const template_entity_1 = require("../templates/template.entity");
let Flow = class Flow {
    flowId;
    organizationId;
    organization;
    name;
    isActive;
    description;
    icon;
    gradient;
    basedOnTemplateId;
    basedOnTemplate;
    // ─── Version pointers ────────────────────────────────────────────────────
    publishedVersionId;
    // Lazy arrow to avoid circular reference at module evaluation time.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    publishedVersion;
    draftVersionId;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    draftVersion;
    // ─── Lock fields ─────────────────────────────────────────────────────────
    isLocked;
    lockedByUserId;
    lockedByUser;
    lockedAt;
    // ─── Standard audit fields ───────────────────────────────────────────────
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
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "icon", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "gradient", void 0);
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
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "publishedVersionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => require('./flowVersion.entity').FlowVersion, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'publishedVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], Flow.prototype, "publishedVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "draftVersionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => require('./flowVersion.entity').FlowVersion, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'draftVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], Flow.prototype, "draftVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isLocked", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'lockedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedByUser", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedAt", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Flow.prototype, "standardFields", void 0);
exports.Flow = Flow = __decorate([
    (0, typeorm_1.Entity)('flows')
], Flow);
class CreateFlowDTO {
    name;
    description;
    icon;
    gradient;
    data;
    basedOnTemplateId;
}
exports.CreateFlowDTO = CreateFlowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable flow name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional flow description' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lucide icon name (e.g. "Workflow", "Mail")' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Gradient index string from gradients.ts (e.g. "0", "5")' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "gradient", void 0);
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
    // Three-state field: absent = leave alone, null = clear, string = set.
    description;
    icon;
    gradient;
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
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional flow description' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lucide icon name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Gradient index string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "gradient", void 0);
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
class FlowRowDTO {
    flowId;
    organizationId;
    name;
    description;
    icon;
    gradient;
    isActive;
    basedOnTemplateId;
    createdAt;
    updatedAt;
    componentIds;
}
exports.FlowRowDTO = FlowRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'Lucide icon name' }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'Gradient index string' }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], FlowRowDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "basedOnTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'Standard createdDate' }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'Standard updatedDate' }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [String],
        description: 'Unique componentId values of every component vertex in the flow graph.',
    }),
    __metadata("design:type", Array)
], FlowRowDTO.prototype, "componentIds", void 0);
