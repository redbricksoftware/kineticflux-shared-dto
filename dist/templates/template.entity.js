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
exports.HardDeleteConflictDTO = exports.TemplateDetailDTO = exports.TemplateRowDTO = exports.PatchTemplateDTO = exports.UpdateTemplateDTO = exports.CreateTemplateDTO = exports.BlankedFieldDTO = exports.Template = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
const templateScope_enum_1 = require("../shared/enums/templateScope.enum");
const category_entity_1 = require("./category.entity");
const graphPayload_dto_1 = require("./graphPayload.dto");
const maxJsonSize_validator_1 = require("../shared/validators/maxJsonSize.validator");
let Template = class Template {
    templateId;
    scope;
    organizationId;
    organization;
    name;
    description;
    icon;
    gradient;
    nodes;
    edges;
    createdBy;
    updatedBy;
    archivedAt;
    deletedAt;
    aiSummary;
    aiUsageNotes;
    categories;
    lockVersion;
    createdAt;
    updatedAt;
};
exports.Template = Template;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Template primary key.',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Template.prototype, "templateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Visibility scope. PLATFORM templates are visible to every org; ORG templates only to their owning org.',
        enum: templateScope_enum_1.TemplateScopeENUM,
        enumName: 'TemplateScopeENUM',
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: templateScope_enum_1.TemplateScopeENUM, nullable: false }),
    __metadata("design:type", String)
], Template.prototype, "scope", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning organization id; null for PLATFORM-scoped templates.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Template.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name shown in the templates catalog.',
        example: 'Stripe → Slack: payment alerts',
        type: String,
        maxLength: 255,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: false }),
    __metadata("design:type", String)
], Template.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Long-form description.',
        example: 'Posts a Slack message every time Stripe records a successful charge.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name shown on the template card.',
        example: 'credit-card',
        type: String,
        maxLength: 64,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tailwind gradient key shown on the template card.',
        example: 'sunset',
        type: String,
        maxLength: 32,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ReactFlow node array snapshot at template-publish time.',
        type: 'array',
        items: { type: 'object', additionalProperties: true },
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Array)
], Template.prototype, "nodes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ReactFlow edge array snapshot at template-publish time.',
        type: 'array',
        items: { type: 'object', additionalProperties: true },
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Array)
], Template.prototype, "edges", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the creator.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the most recent editor.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When the template was archived; null when active.',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "archivedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Soft-delete timestamp; null when not deleted.',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "deletedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Short summary surfaced to the AI Integration Builder.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Longer notes surfaced to the AI Integration Builder.',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "aiUsageNotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Categories assigned to this template (via template_categories join table).',
        type: () => [category_entity_1.Category],
    }),
    (0, typeorm_1.ManyToMany)(() => category_entity_1.Category),
    (0, typeorm_1.JoinTable)({
        name: 'template_categories',
        joinColumn: { name: 'templateId', referencedColumnName: 'templateId' },
        inverseJoinColumn: { name: 'categoryId', referencedColumnName: 'categoryId' },
    }),
    __metadata("design:type", Array)
], Template.prototype, "categories", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Optimistic-lock version. Pass this back in UpdateTemplateDTO.lockVersion to prevent concurrent edit conflicts.',
        type: Number,
    }),
    (0, typeorm_1.VersionColumn)(),
    __metadata("design:type", Number)
], Template.prototype, "lockVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row creation timestamp.',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Template.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row last-updated timestamp.',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], Template.prototype, "updatedAt", void 0);
exports.Template = Template = __decorate([
    (0, typeorm_1.Entity)('templates'),
    (0, typeorm_1.Check)('ck_template_scope_org_coherence', `("scope" = 'PLATFORM' AND "organizationId" IS NULL)
   OR ("scope" = 'ORG' AND "organizationId" IS NOT NULL)`)
], Template);
// ----------------------------- DTOs -----------------------------
class BlankedFieldDTO {
    nodeId;
    fieldName;
}
exports.BlankedFieldDTO = BlankedFieldDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'In-flow node id whose field will be blanked when the template is instantiated.',
        example: 'node-slack-1',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], BlankedFieldDTO.prototype, "nodeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Name of the input field on that node to blank.',
        example: 'apiKey',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], BlankedFieldDTO.prototype, "fieldName", void 0);
class CreateTemplateDTO {
    sourceFlowId;
    name;
    description;
    icon;
    gradient;
    aiSummary;
    aiUsageNotes;
    blankedFields = [];
    categoryIds = [];
    scope;
    organizationId;
}
exports.CreateTemplateDTO = CreateTemplateDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flow id whose nodes/edges snapshot will be copied as the template body.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "sourceFlowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name shown in the templates catalog.',
        example: 'Stripe → Slack: payment alerts',
        type: String,
        maxLength: 255,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Long-form description.',
        example: 'Posts a Slack message every time Stripe records a successful charge.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name shown on the template card.',
        example: 'credit-card',
        type: String,
        maxLength: 64,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tailwind gradient key shown on the template card.',
        example: 'sunset',
        type: String,
        maxLength: 32,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Short summary surfaced to the AI Integration Builder.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Longer notes surfaced to the AI Integration Builder.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "aiUsageNotes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Per-node fields to blank when the template is instantiated.',
        type: [BlankedFieldDTO],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BlankedFieldDTO),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateTemplateDTO.prototype, "blankedFields", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Category ids to assign to the template.',
        type: [String],
        format: 'uuid',
        example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)(undefined, { each: true }),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateTemplateDTO.prototype, "categoryIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Visibility scope. Must match the route used (PLATFORM for /templates, ORG for /organizations/:orgId/templates).',
        enum: templateScope_enum_1.TemplateScopeENUM,
        enumName: 'TemplateScopeENUM',
    }),
    (0, class_validator_1.IsEnum)(templateScope_enum_1.TemplateScopeENUM),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "scope", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning organization id; required when scope === ORG and must match `:orgId`.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.ValidateIf)((o) => o.scope === templateScope_enum_1.TemplateScopeENUM.ORG),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateTemplateDTO.prototype, "organizationId", void 0);
class UpdateTemplateDTO {
    sourceFlowId;
    graph;
    lockVersion;
    name;
    description;
    icon;
    gradient;
    aiSummary;
    aiUsageNotes;
    blankedFields = [];
    categoryIds;
}
exports.UpdateTemplateDTO = UpdateTemplateDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Source flow to re-snapshot nodes/edges from. Mutually exclusive with `graph`.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((o) => !o.graph),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "sourceFlowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => graphPayload_dto_1.GraphPayloadDTO,
        description: 'Inline graph for direct edits. Mutually exclusive with `sourceFlowId`.',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((o) => !o.sourceFlowId),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => graphPayload_dto_1.GraphPayloadDTO),
    (0, maxJsonSize_validator_1.MaxJsonSize)(2 * 1024 * 1024),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", graphPayload_dto_1.GraphPayloadDTO)
], UpdateTemplateDTO.prototype, "graph", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Number, description: 'Optimistic-lock version loaded with the template. Server returns 409 on mismatch.' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateTemplateDTO.prototype, "lockVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name shown in the templates catalog.',
        example: 'Stripe → Slack: payment alerts',
        type: String,
        maxLength: 255,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Long-form description.',
        example: 'Posts a Slack message every time Stripe records a successful charge.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name shown on the template card.',
        example: 'credit-card',
        type: String,
        maxLength: 64,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tailwind gradient key shown on the template card.',
        example: 'sunset',
        type: String,
        maxLength: 32,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Short summary surfaced to the AI Integration Builder.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Longer notes surfaced to the AI Integration Builder.',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], UpdateTemplateDTO.prototype, "aiUsageNotes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Per-node fields to blank when the template is instantiated.',
        type: [BlankedFieldDTO],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BlankedFieldDTO),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateTemplateDTO.prototype, "blankedFields", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Replacement set of category ids.',
        type: [String],
        format: 'uuid',
        example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)(undefined, { each: true }),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], UpdateTemplateDTO.prototype, "categoryIds", void 0);
class PatchTemplateDTO {
    name;
    /**
     * Field-clear semantics — `@ValidateIf((_, v) => v !== null)` lets explicit `null`
     * pass through (clears the column); `@IsOptional()` treats absence as "leave alone".
     */
    description;
    icon;
    gradient;
    aiSummary;
    aiUsageNotes;
    categoryIds;
}
exports.PatchTemplateDTO = PatchTemplateDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New display name.',
        example: 'Stripe → Slack: payment alerts',
        type: String,
        maxLength: 255,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PatchTemplateDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New description text. `null` clears the column; absence leaves it alone.',
        example: 'Posts a Slack message on every successful charge.',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PatchTemplateDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New Lucide icon name. `null` clears the column.',
        example: 'credit-card',
        type: String,
        maxLength: 64,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PatchTemplateDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New gradient key. `null` clears the column.',
        example: 'sunset',
        type: String,
        maxLength: 32,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PatchTemplateDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New AI summary text. `null` clears the column.',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PatchTemplateDTO.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New AI usage-notes text. `null` clears the column.',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PatchTemplateDTO.prototype, "aiUsageNotes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Replacement set of category ids.',
        type: [String],
        format: 'uuid',
        example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsUUID)(undefined, { each: true }),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], PatchTemplateDTO.prototype, "categoryIds", void 0);
class TemplateRowDTO {
    templateId;
    scope;
    organizationId;
    name;
    description;
    icon;
    gradient;
    aiSummary;
    aiUsageNotes;
    archivedAt;
    categories;
    createdBy;
    createdAt;
    updatedBy;
    updatedAt;
}
exports.TemplateRowDTO = TemplateRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Template primary key.',
        example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], TemplateRowDTO.prototype, "templateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Visibility scope.',
        enum: templateScope_enum_1.TemplateScopeENUM,
        enumName: 'TemplateScopeENUM',
    }),
    __metadata("design:type", String)
], TemplateRowDTO.prototype, "scope", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Owning organization id; null for PLATFORM-scoped templates.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name.',
        example: 'Stripe → Slack: payment alerts',
        type: String,
    }),
    __metadata("design:type", String)
], TemplateRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Long-form description.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lucide icon name.',
        example: 'credit-card',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Gradient key.',
        example: 'sunset',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'AI summary text.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'AI usage-notes text.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "aiUsageNotes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When the template was archived; null when active.',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "archivedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Categories assigned to this template.',
        type: [category_entity_1.CategoryRowDTO],
    }),
    __metadata("design:type", Array)
], TemplateRowDTO.prototype, "categories", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the creator.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row creation timestamp.',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", Date)
], TemplateRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User id of the most recent editor.',
        example: '22222222-2222-2222-2222-222222222222',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], TemplateRowDTO.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Row last-updated timestamp.',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", Date)
], TemplateRowDTO.prototype, "updatedAt", void 0);
class TemplateDetailDTO extends TemplateRowDTO {
    nodes;
    edges;
}
exports.TemplateDetailDTO = TemplateDetailDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ReactFlow node array snapshot.',
        type: 'array',
        items: { type: 'object', additionalProperties: true },
    }),
    __metadata("design:type", Array)
], TemplateDetailDTO.prototype, "nodes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ReactFlow edge array snapshot.',
        type: 'array',
        items: { type: 'object', additionalProperties: true },
    }),
    __metadata("design:type", Array)
], TemplateDetailDTO.prototype, "edges", void 0);
class HardDeleteConflictDTO {
    referencingFlowIds;
}
exports.HardDeleteConflictDTO = HardDeleteConflictDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flow ids that still reference the template; surfaced when a hard-delete is rejected with 409.',
        type: [String],
        format: 'uuid',
        example: ['33333333-3333-3333-3333-333333333333'],
    }),
    __metadata("design:type", Array)
], HardDeleteConflictDTO.prototype, "referencingFlowIds", void 0);
