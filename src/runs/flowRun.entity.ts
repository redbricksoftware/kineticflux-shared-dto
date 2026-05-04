import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsObject, IsOptional, IsUUID, Min } from 'class-validator';
import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { User } from '../auth/user.entity';
import {
  FlowRunKindENUM,
  RunPriorityTierENUM,
  RunStatusENUM,
  RunTriggerENUM,
} from '../shared/enums/flowRun.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import type { FlowGraph } from './flow.entity';
import { Flow } from './flow.entity';

@Check(`("kind" = 'FULL' AND "targetVertexId" IS NULL) OR ("kind" = 'PARTIAL' AND "targetVertexId" IS NOT NULL)`)
@Index(['organizationId', 'status'])
@Index(['status', 'heartbeatAt'])
@Index(['parentFlowRunId'])
@Entity('flow_runs')
export class FlowRun {
  @PrimaryGeneratedColumn('uuid')
  flowRunId: string;

  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ type: 'uuid', nullable: false })
  flowId: string;

  @ManyToOne(() => Flow, { nullable: false })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow: Relation<Flow>;

  @Column({ type: 'uuid', nullable: true })
  parentFlowRunId: string | null;

  @ManyToOne(() => FlowRun, { nullable: true })
  @JoinColumn({ name: 'parentFlowRunId', referencedColumnName: 'flowRunId' })
  parentFlowRun: Relation<FlowRun> | null;

  @Column({ type: 'enum', enum: RunStatusENUM, nullable: false })
  status: RunStatusENUM;

  @Column({ type: 'enum', enum: RunTriggerENUM, nullable: false })
  triggeredBy: RunTriggerENUM;

  @Column({ type: 'uuid', nullable: true })
  actorUserId: string | null;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'actorUserId', referencedColumnName: 'userId' })
  actorUser: Relation<User> | null;

  @Column({ type: 'enum', enum: RunPriorityTierENUM, nullable: false })
  priorityTier: RunPriorityTierENUM;

  @Column({ type: 'enum', enum: FlowRunKindENUM, nullable: false, default: FlowRunKindENUM.FULL })
  kind: FlowRunKindENUM;

  @Column({ type: 'text', nullable: true })
  targetVertexId: string | null;

  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  inputs: object;

  @Column({ type: 'jsonb', nullable: false })
  flowSnapshot: FlowGraph;

  @Column({ type: 'jsonb', nullable: true })
  result: object | null;

  @Column({ type: 'jsonb', nullable: true })
  vertexConfigHashes: Record<string, string> | null;

  @Column({ type: 'jsonb', nullable: true })
  seedOutputs: Record<string, unknown> | null;

  @Column({ type: 'jsonb', nullable: true })
  error: object | null;

  @Column({ type: 'int', nullable: false, default: 1 })
  attempt: number;

  @Column({ type: 'int', nullable: false, default: 3 })
  maxRetries: number;

  @Column({ type: 'boolean', nullable: false, default: true })
  autoRetry: boolean;

  @Column({ type: 'int', nullable: true })
  timeoutSeconds: number | null;

  @Column({ type: 'text', nullable: true })
  workerId: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  startedAt: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  finishedAt: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  heartbeatAt: Date | null;

  @CreateDateColumn({ type: 'timestamptz', name: 'enqueuedAt' })
  enqueuedAt: Date;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateFlowRunDTO {
  @ApiProperty({ description: 'Owning organization', format: 'uuid' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'Flow to execute', format: 'uuid' })
  @IsUUID()
  flowId: string;

  @ApiProperty({ enum: RunTriggerENUM, description: 'How this run was initiated' })
  @IsEnum(RunTriggerENUM)
  triggeredBy: RunTriggerENUM;

  @ApiPropertyOptional({ description: 'User who initiated this run', format: 'uuid' })
  @IsUUID()
  @IsOptional()
  actorUserId?: string;

  @ApiPropertyOptional({ enum: RunPriorityTierENUM, description: 'Priority queue tier override; defaults to org tier' })
  @IsEnum(RunPriorityTierENUM)
  @IsOptional()
  priorityTier?: RunPriorityTierENUM;

  @ApiPropertyOptional({ description: 'Input payload for the run', example: {} })
  @IsObject()
  @IsOptional()
  inputs?: object;

  @ApiPropertyOptional({ description: 'Per-run timeout in seconds; clamped to global ceiling' })
  @IsInt()
  @Min(1)
  @IsOptional()
  timeoutSeconds?: number;

  @ApiPropertyOptional({ description: 'Maximum retry attempts (including the first)', example: 3 })
  @IsInt()
  @Min(1)
  @IsOptional()
  maxRetries?: number;

  @ApiPropertyOptional({ description: 'Original FlowRun this is a manual rerun of', format: 'uuid' })
  @IsUUID()
  @IsOptional()
  parentFlowRunId?: string;
}
