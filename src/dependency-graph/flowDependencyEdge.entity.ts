import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum.js';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum.js';

export interface FlowDependencyEdgeSourceLocation {
  vertexId: string;
  inputName: string;
  componentName: string;
  componentVersion: number;
}

@Index('IX_flow_dependency_edges_org_target', ['organizationId', 'targetType', 'targetId'])
@Index('IX_flow_dependency_edges_org_source', ['organizationId', 'sourceType', 'sourceId'])
@Index('IX_flow_dependency_edges_sourceId', ['sourceId'])
// Uniqueness is enforced by partial unique indexes in the migration
// (UQ_flow_dependency_edges_identity_vertex + ..._no_vertex) so NULL sourceVertexId rows
// dedup correctly — Postgres NULL != NULL would defeat a regular UNIQUE.
@Entity('flow_dependency_edges')
export class FlowDependencyEdge {
  @ApiProperty({ type: String, format: 'uuid', description: 'Dependency edge primary key (UUID v7).' })
  @PrimaryUuidV7Column()
  flowDependencyEdgeId!: string;

  @ApiProperty({ type: String, format: 'uuid', description: 'Owning organization id. All dependency-graph queries are scoped by this.' })
  @Column('uuid')
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM', description: 'Type of the source node (e.g. FLOW, CONNECTOR_INSTANCE) that depends on the target.' })
  @Column({ type: 'enum', enum: NodeTypeENUM, enumName: 'flow_dependency_edges_sourcetype_enum' })
  sourceType!: NodeTypeENUM;

  @ApiProperty({ type: String, format: 'uuid', description: 'Id of the source node (interpreted per sourceType) — the dependent entity.' })
  @Column('uuid')
  sourceId!: string;

  @ApiProperty({ type: String, format: 'uuid', description: 'FlowVersion id the source vertex/location was computed from (the snapshot this edge reflects).' })
  @Column('uuid')
  sourceFlowVersionId!: string;

  @ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM', description: 'Type of the target node (e.g. CONNECTOR_INSTANCE, SECRET) that the source depends on.' })
  @Column({ type: 'enum', enum: NodeTypeENUM, enumName: 'flow_dependency_edges_targettype_enum' })
  targetType!: NodeTypeENUM;

  @ApiProperty({ type: String, format: 'uuid', description: 'Id of the target node (interpreted per targetType) — the depended-upon entity.' })
  @Column('uuid')
  targetId!: string;

  @ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM', description: 'Semantic kind of dependency this edge represents.' })
  @Column({ type: 'enum', enum: EdgeKindENUM, enumName: 'flow_dependency_edges_edgekind_enum' })
  edgeKind!: EdgeKindENUM;

  // Author-assigned vertex id from the flow DAG — NOT a UUID (matches
  // Trigger.vertexId / FlowRunVertexResult.vertexId, both `text`).
  @ApiProperty({ type: String, nullable: true, example: 'slack-post-1', description: 'Denormalized vertex id from sourceLocation, present in the partial unique constraint to allow N edges per (flow, instance) when multiple vertices reference the same target. Author-assigned — NOT a UUID.' })
  @Column({ type: 'text', nullable: true })
  sourceVertexId!: string | null;

  @ApiProperty({ type: 'object', additionalProperties: true, description: 'Where in the source graph the dependency originates: { vertexId, inputName, componentName, componentVersion }.' })
  @Column('jsonb')
  sourceLocation!: FlowDependencyEdgeSourceLocation;

  @ApiProperty({ type: String, format: 'date-time', description: 'When this dependency edge was last (re)computed.' })
  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  computedAt!: Date;
}
