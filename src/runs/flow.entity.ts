import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, IsUUID } from 'class-validator';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm';
import type { Edge as RFEdge, Node as RFNode, ReactFlowJsonObject } from '@xyflow/react';
import { Organization } from '../auth/organization.entity';
import { StandardFields } from '../shared/models/standardField.entity';
import { Template } from '../templates/template.entity';

export type FlowNodeData = Record<string, unknown>;
export type FlowNode = RFNode<FlowNodeData>;
export type FlowEdge = RFEdge;
export type FlowGraph = ReactFlowJsonObject<FlowNode, FlowEdge>;

@Entity('Flows')
export class Flow {
  @PrimaryGeneratedColumn('uuid')
  flowId: string;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ nullable: false })
  name: string;

  @Column({
    type: 'jsonb',
    nullable: false,
    default: () => `'{"nodes":[],"edges":[],"viewport":{"x":0,"y":0,"zoom":1}}'`,
  })
  data: FlowGraph;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Index()
  @Column({ type: 'uuid', nullable: true })
  basedOnTemplateId: string | null;

  @ManyToOne(() => Template, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'basedOnTemplateId', referencedColumnName: 'templateId' })
  basedOnTemplate: Relation<Template> | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateFlowDTO {
  /**
   * Optional in the wire body. The org-scoped POST route
   * `/organizations/:orgId/flows` derives organizationId from the path; this
   * field exists for backwards-compat callers that send it explicitly. When
   * present, the controller asserts it matches the path orgId (400 on mismatch).
   */
  @ApiPropertyOptional({ description: 'Owning organization', format: 'uuid' })
  @IsUUID()
  @IsOptional()
  organizationId?: string;

  @ApiProperty({ description: 'Human-readable flow name' })
  @IsString()
  name: string;

  @ApiPropertyOptional({
    description: 'ReactFlow graph definition: { nodes, edges, viewport }. Defaults to empty graph.',
    example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
  })
  @IsObject()
  @IsOptional()
  data?: FlowGraph;

  @ApiPropertyOptional({ format: 'uuid', description: 'Source template (lineage). Set on clone-from-template; immutable thereafter.' })
  @IsUUID()
  @IsOptional()
  basedOnTemplateId?: string;
}

export class UpdateFlowDTO {
  @ApiPropertyOptional({ description: 'Human-readable flow name' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'ReactFlow graph definition: { nodes, edges, viewport }.' })
  @IsObject()
  @IsOptional()
  data?: FlowGraph;

  @ApiPropertyOptional({ description: 'Whether the flow is active' })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
