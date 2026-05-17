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
exports.ConnectorInstanceUsage = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const flow_entity_1 = require("../runs/flow.entity");
const flowVersion_entity_1 = require("../runs/flowVersion.entity");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const connectorInstance_entity_1 = require("./connectorInstance.entity");
let ConnectorInstanceUsage = class ConnectorInstanceUsage {
    connectorInstanceUsageId;
    organizationId;
    organization;
    connectorInstanceId;
    connectorInstance;
    flowId;
    flow;
    flowVersionId;
    flowVersion;
    vertexId;
    vertexName;
    standardFields;
};
exports.ConnectorInstanceUsage = ConnectorInstanceUsage;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Connector instance usage primary key (UUID v7).',
        example: 'aa11bb22-cc33-dd44-ee55-ff6677889900',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "connectorInstanceUsageId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id (denormalized from ConnectorInstance.organizationId for tenant scoping).',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Connector instance referenced by the vertex.',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "connectorInstanceId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => connectorInstance_entity_1.ConnectorInstance, { nullable: false, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'connectorInstanceId', referencedColumnName: 'connectorInstanceId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "connectorInstance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flow that contains the vertex.',
        example: '22222222-3333-4444-5555-666666666666',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "flow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flow version that contains the vertex. Junction rows are immutable per version — a new draft save inserts new rows.',
        example: '33333333-4444-5555-6666-777777777777',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "flowVersionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flowVersion_entity_1.FlowVersion, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'flowVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], ConnectorInstanceUsage.prototype, "flowVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'xyflow node id of the vertex that references the connector instance.',
        example: 'node-1234',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vertex display label (data.label) captured at sync time; falls back to vertexId when label is absent.',
        example: 'S3 Upload',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConnectorInstanceUsage.prototype, "vertexName", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], ConnectorInstanceUsage.prototype, "standardFields", void 0);
exports.ConnectorInstanceUsage = ConnectorInstanceUsage = __decorate([
    (0, typeorm_1.Index)('IX_connector_instance_usages_org_instance', ['organizationId', 'connectorInstanceId']),
    (0, typeorm_1.Index)('IX_connector_instance_usages_flowVersion', ['flowVersionId']),
    (0, typeorm_1.Unique)('UQ_connector_instance_usages_version_vertex', ['flowVersionId', 'vertexId']),
    (0, typeorm_1.Entity)('connector_instance_usages')
], ConnectorInstanceUsage);
