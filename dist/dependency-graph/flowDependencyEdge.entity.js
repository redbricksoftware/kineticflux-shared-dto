var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum.js';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum.js';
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
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "flowDependencyEdgeId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "organization", void 0);
__decorate([
    ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' }),
    Column({ type: 'enum', enum: NodeTypeENUM, enumName: 'flow_dependency_edges_sourcetype_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceType", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceFlowVersionId", void 0);
__decorate([
    ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' }),
    Column({ type: 'enum', enum: NodeTypeENUM, enumName: 'flow_dependency_edges_targettype_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "targetType", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "targetId", void 0);
__decorate([
    ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM' }),
    Column({ type: 'enum', enum: EdgeKindENUM, enumName: 'flow_dependency_edges_edgekind_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "edgeKind", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true, description: 'Denormalized vertex id from sourceLocation, present in the partial unique constraint to allow N edges per (flow, instance) when multiple vertices reference the same target.' }),
    Column('uuid', { nullable: true }),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "sourceVertexId", void 0);
__decorate([
    ApiProperty({ type: 'object', additionalProperties: true }),
    Column('jsonb'),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "sourceLocation", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], FlowDependencyEdge.prototype, "computedAt", void 0);
FlowDependencyEdge = __decorate([
    Index('IX_flow_dependency_edges_org_target', ['organizationId', 'targetType', 'targetId']),
    Index('IX_flow_dependency_edges_org_source', ['organizationId', 'sourceType', 'sourceId']),
    Index('IX_flow_dependency_edges_sourceId', ['sourceId'])
    // Uniqueness is enforced by partial unique indexes in the migration
    // (UQ_flow_dependency_edges_identity_vertex + ..._no_vertex) so NULL sourceVertexId rows
    // dedup correctly — Postgres NULL != NULL would defeat a regular UNIQUE.
    ,
    Entity('flow_dependency_edges')
], FlowDependencyEdge);
export { FlowDependencyEdge };
