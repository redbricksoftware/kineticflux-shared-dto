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
exports.FlowVersionDetailDTO = exports.FlowVersionRowDTO = exports.FlowVersion = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const user_entity_1 = require("../auth/user.entity");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let FlowVersion = class FlowVersion {
    flowVersionId;
    organizationId;
    organization;
    flowId;
    // Lazy arrow avoids circular-import at module evaluation time.
    // TypeORM resolves this at runtime after all modules have loaded.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    flow;
    versionNumber;
    data;
    publishedAt;
    createdByUserId;
    createdByUser;
    standardFields;
};
exports.FlowVersion = FlowVersion;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique flow-version identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], FlowVersion.prototype, "flowVersionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowVersion.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization (relation)', type: () => organization_entity_1.Organization }),
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning flow id', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowVersion.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => require('./flow.entity').Flow, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "flow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monotonically-increasing version number per flow (1-based)', example: 1, type: Number }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], FlowVersion.prototype, "versionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ReactFlow graph definition snapshot for this version: { nodes, edges, viewport }',
        type: 'object',
        additionalProperties: true,
        example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When this version was published; null for drafts', example: null, type: String, format: 'date-time', nullable: true }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "publishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User id that authored this version', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowVersion.prototype, "createdByUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User that authored this version (relation)', type: () => user_entity_1.User }),
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'createdByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], FlowVersion.prototype, "createdByUser", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => standardField_entity_1.StandardFields }),
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], FlowVersion.prototype, "standardFields", void 0);
exports.FlowVersion = FlowVersion = __decorate([
    (0, typeorm_1.Entity)('flow_versions'),
    (0, typeorm_1.Unique)(['flowId', 'versionNumber'])
], FlowVersion);
// ─── DTOs ────────────────────────────────────────────────────────────────────
class FlowVersionRowDTO {
    flowVersionId;
    flowId;
    organizationId;
    versionNumber;
    publishedAt;
    createdByUserId;
    createdAt;
}
exports.FlowVersionRowDTO = FlowVersionRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique flow-version identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "flowVersionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning flow id', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monotonically-increasing version number per flow (1-based)', example: 1, type: Number }),
    __metadata("design:type", Number)
], FlowVersionRowDTO.prototype, "versionNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'When this version was published; null for drafts', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowVersionRowDTO.prototype, "publishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User id that authored this version', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionRowDTO.prototype, "createdByUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Standard createdDate; ISO 8601', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowVersionRowDTO.prototype, "createdAt", void 0);
/** Returned by GET /versions/:versionId — adds the graph payload. */
class FlowVersionDetailDTO extends FlowVersionRowDTO {
    data;
}
exports.FlowVersionDetailDTO = FlowVersionDetailDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ReactFlow graph definition snapshot for this version',
        type: 'object',
        additionalProperties: true,
        example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
    }),
    __metadata("design:type", Object)
], FlowVersionDetailDTO.prototype, "data", void 0);
