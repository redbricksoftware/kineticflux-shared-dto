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
exports.FlowDependencyEdge = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
const edgeKind_enum_1 = require("../shared/enums/edgeKind.enum");
const nodeType_enum_1 = require("../shared/enums/nodeType.enum");
let FlowDependencyEdge = class FlowDependencyEdge {
    flowDependencyEdgeId;
    organizationId;
    organization;
    sourceType;
    sourceId;
    sourceFlowVersionId;
    targetType;
    targetId;
    edgeKind;
    sourceVertexId;
    sourceLocation;
    computedAt;
};
exports.FlowDependencyEdge = FlowDependencyEdge;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "flowDependencyEdgeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: nodeType_enum_1.NodeTypeENUM, enumName: 'NodeTypeENUM' }),
    (0, typeorm_1.Column)({ type: 'enum', enum: nodeType_enum_1.NodeTypeENUM, enumName: 'flow_dependency_edges_sourcetype_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceFlowVersionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: nodeType_enum_1.NodeTypeENUM, enumName: 'NodeTypeENUM' }),
    (0, typeorm_1.Column)({ type: 'enum', enum: nodeType_enum_1.NodeTypeENUM, enumName: 'flow_dependency_edges_targettype_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "targetType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "targetId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: edgeKind_enum_1.EdgeKindENUM, enumName: 'EdgeKindENUM' }),
    (0, typeorm_1.Column)({ type: 'enum', enum: edgeKind_enum_1.EdgeKindENUM, enumName: 'flow_dependency_edges_edgekind_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "edgeKind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid', nullable: true, description: 'Denormalized vertex id from sourceLocation, present in the partial unique constraint to allow N edges per (flow, instance) when multiple vertices reference the same target.' }),
    (0, typeorm_1.Column)('uuid', { nullable: true }),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "sourceVertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)('jsonb'),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "sourceLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    (0, typeorm_1.Column)({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], FlowDependencyEdge.prototype, "computedAt", void 0);
exports.FlowDependencyEdge = FlowDependencyEdge = __decorate([
    (0, typeorm_1.Index)('IX_flow_dependency_edges_org_target', ['organizationId', 'targetType', 'targetId']),
    (0, typeorm_1.Index)('IX_flow_dependency_edges_org_source', ['organizationId', 'sourceType', 'sourceId']),
    (0, typeorm_1.Index)('IX_flow_dependency_edges_sourceId', ['sourceId'])
    // Uniqueness is enforced by partial unique indexes in the migration
    // (UQ_flow_dependency_edges_identity_vertex + ..._no_vertex) so NULL sourceVertexId rows
    // dedup correctly — Postgres NULL != NULL would defeat a regular UNIQUE.
    ,
    (0, typeorm_1.Entity)('flow_dependency_edges')
], FlowDependencyEdge);
