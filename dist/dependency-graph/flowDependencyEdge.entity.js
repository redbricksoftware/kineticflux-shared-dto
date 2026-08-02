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
    // Provenance only — see the DTO-ARCH-005 note above the @Entity decorator.
    // Always the PUBLISHED version at extraction time; uniform across all live
    // edges of one source; not in the identity and intentionally un-indexed (no
    // query reads it; a bare index here would be write amplification of the kind
    // DTO-PERF-005 already flags on this table).
    sourceFlowVersionId;
    targetType;
    targetId;
    edgeKind;
    // Author-assigned vertex id from the flow DAG — NOT a UUID (matches
    // Trigger.vertexId / FlowRunVertexResult.vertexId, both `text`).
    sourceVertexId;
    sourceLocation;
    computedAt;
};
__decorate([
    ApiProperty({ type: String, format: 'uuid', description: 'Dependency edge primary key (UUID v7).' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "flowDependencyEdgeId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', description: 'Owning organization id. All dependency-graph queries are scoped by this.' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "organization", void 0);
__decorate([
    ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM', description: 'Type of the source node (e.g. FLOW, CONNECTOR_INSTANCE) that depends on the target.' }),
    Column({ type: 'enum', enum: NodeTypeENUM, enumName: 'flow_dependency_edges_sourcetype_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceType", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', description: 'Id of the source node (interpreted per sourceType) — the dependent entity.' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', description: 'FlowVersion id the source vertex/location was computed from (always the PUBLISHED version — the snapshot this edge reflects).' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "sourceFlowVersionId", void 0);
__decorate([
    ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM', description: 'Type of the target node (e.g. CONNECTOR_INSTANCE, SECRET) that the source depends on.' }),
    Column({ type: 'enum', enum: NodeTypeENUM, enumName: 'flow_dependency_edges_targettype_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "targetType", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', description: 'Id of the target node (interpreted per targetType) — the depended-upon entity.' }),
    Column('uuid'),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "targetId", void 0);
__decorate([
    ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM', description: 'Semantic kind of dependency this edge represents.' }),
    Column({ type: 'enum', enum: EdgeKindENUM, enumName: 'flow_dependency_edges_edgekind_enum' }),
    __metadata("design:type", String)
], FlowDependencyEdge.prototype, "edgeKind", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, example: 'slack-post-1', description: 'Denormalized vertex id from sourceLocation, present in the partial unique constraint to allow N edges per (flow, instance) when multiple vertices reference the same target. Author-assigned — NOT a UUID.' }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "sourceVertexId", void 0);
__decorate([
    ApiProperty({ type: 'object', additionalProperties: true, description: 'Where in the source graph the dependency originates: { vertexId, inputName, componentName, componentVersion }.' }),
    Column('jsonb'),
    __metadata("design:type", Object)
], FlowDependencyEdge.prototype, "sourceLocation", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time', description: 'When this dependency edge was last (re)computed.' }),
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
    //
    // DTO-ARCH-005 — why `sourceFlowVersionId` is deliberately NOT part of that
    // identity: edges are extracted PUBLISHED-ONLY (DependencyGraphService.
    // extractEdgesForFlow loads `flow.publishedVersion`; a flow with no published
    // version produces zero edges) and are replaced WHOLESALE per source —
    // `DELETE WHERE (sourceId, organizationId)` then re-INSERT, inside one
    // pg_advisory_xact_lock'd transaction. So every live edge of a flow shares ONE
    // sourceFlowVersionId and that version is always the published one: the column
    // is PROVENANCE, not identity. Adding it to the unique key would permit two
    // live edges per (flow, vertex, target) originating from different versions —
    // a state the extractor cannot produce and that would double-count dependents
    // in the atlas/dependents UI if it ever did. (Cross-ref DTO-ARCH-002: the
    // draft-vs-published ambiguity is carried by FlowSecretBinding, which IS
    // version-scoped because it holds rows for both versions at once; the hard
    // delete-safety guard is that table's ON DELETE RESTRICT FK, not this edge.)
    ,
    Entity('flow_dependency_edges')
], FlowDependencyEdge);
export { FlowDependencyEdge };
