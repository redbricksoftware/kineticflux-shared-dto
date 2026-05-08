import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, IsUUID, MaxLength, ValidateIf } from 'class-validator';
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

@Entity('flows')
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

  @Column({ type: 'text', nullable: true })
  icon: string | null;

  @Column({ type: 'text', nullable: true })
  gradient: string | null;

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
  @ApiProperty({ description: 'Human-readable flow name' })
  @IsString()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ description: 'Optional flow description' })
  @IsString()
  @IsOptional()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({ description: 'Lucide icon name (e.g. "Workflow", "Mail")' })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({ description: 'Gradient index string from gradients.ts (e.g. "0", "5")' })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  gradient?: string;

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

  // Three-state field: absent = leave alone, null = clear, string = set.
  @ApiPropertyOptional({ description: 'Optional flow description' })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(1000)
  description?: string | null;

  @ApiPropertyOptional({ description: 'Lucide icon name' })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({ description: 'Gradient index string' })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  gradient?: string;

  @ApiPropertyOptional({ description: 'ReactFlow graph definition: { nodes, edges, viewport }.' })
  @IsObject()
  @IsOptional()
  data?: FlowGraph;

  @ApiPropertyOptional({ description: 'Whether the flow is active' })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class FlowRowDTO {
  @ApiProperty({ format: 'uuid' })
  flowId: string;

  @ApiProperty({ format: 'uuid' })
  organizationId: string;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional({ nullable: true })
  description: string | null;

  @ApiPropertyOptional({ nullable: true, description: 'Lucide icon name' })
  icon: string | null;

  @ApiPropertyOptional({ nullable: true, description: 'Gradient index string' })
  gradient: string | null;

  @ApiProperty()
  isActive: boolean;

  @ApiPropertyOptional({ format: 'uuid', nullable: true })
  basedOnTemplateId: string | null;

  @ApiPropertyOptional({ nullable: true, description: 'Standard createdDate' })
  createdAt: Date | null;

  @ApiPropertyOptional({ nullable: true, description: 'Standard updatedDate' })
  updatedAt: Date | null;

  @ApiProperty({
    type: [String],
    description: 'Unique componentId values of every component vertex in the flow graph.',
  })
  componentIds: string[];
}
