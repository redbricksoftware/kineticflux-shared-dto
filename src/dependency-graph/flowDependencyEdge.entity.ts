import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation, Unique } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum';

export interface FlowDependencyEdgeSourceLocation {
  vertexId: string;
  inputName: string;
  componentName: string;
  componentVersion: number;
}

@Index('IX_flow_dependency_edges_org_target', ['organizationId', 'targetType', 'targetId'])
@Index('IX_flow_dependency_edges_org_source', ['organizationId', 'sourceType', 'sourceId'])
@Index('IX_flow_dependency_edges_sourceId', ['sourceId'])
@Unique('UQ_flow_dependency_edges_identity', ['organizationId', 'sourceId', 'targetId', 'edgeKind', 'sourceVertexId'])
@Entity('flow_dependency_edges')
export class FlowDependencyEdge {
  @ApiProperty({ type: String, format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column('uuid')
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' })
  @Column({ type: 'enum', enum: NodeTypeENUM })
  sourceType: NodeTypeENUM;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column('uuid')
  sourceId: string;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column('uuid')
  sourceFlowVersionId: string;

  @ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' })
  @Column({ type: 'enum', enum: NodeTypeENUM })
  targetType: NodeTypeENUM;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column('uuid')
  targetId: string;

  @ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM' })
  @Column({ type: 'enum', enum: EdgeKindENUM })
  edgeKind: EdgeKindENUM;

  @ApiProperty({ type: String, format: 'uuid', nullable: true, description: 'Denormalized vertex id from sourceLocation, present in the unique constraint to allow N edges per (flow, instance) when multiple vertices reference the same target.' })
  @Column('uuid', { nullable: true })
  sourceVertexId: string | null;

  @ApiProperty({ type: 'object', additionalProperties: true })
  @Column('jsonb')
  sourceLocation: FlowDependencyEdgeSourceLocation;

  @ApiProperty({ type: String, format: 'date-time' })
  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  computedAt: Date;
}
