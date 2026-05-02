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

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateFlowDTO {
  @ApiProperty({ description: 'Owning organization', format: 'uuid' })
  @IsUUID()
  organizationId: string;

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
