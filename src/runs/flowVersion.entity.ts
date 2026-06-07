import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Flow, type FlowGraph } from './flow.entity.js';
import type { FlowInterfaceDTO } from './flowInterface.dto.js';

@Entity('flow_versions')
@Unique(['flowId', 'versionNumber'])
export class FlowVersion {
  @ApiProperty({ description: 'Unique flow-version identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  flowVersionId!: string;

  @ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ApiProperty({ description: 'Owning organization (relation)', type: () => Organization })
  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ description: 'Owning flow id', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  // M5: no standalone @Index — @Unique(['flowId','versionNumber']) already
  // provides a flowId-prefix btree, which serves flowId-only lookups and the
  // CASCADE delete-check. A second flowId index would be pure write amplification.
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  // Circular flow ↔ flowVersion ref: the `() => Flow` thunk is called lazily by
  // TypeORM at metadata-build time, long after both modules finish evaluating.
  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow: Relation<unknown>;

  @ApiProperty({ description: 'Monotonically-increasing version number per flow (1-based)', example: 1, type: Number })
  @Column({ type: 'integer', nullable: false })
  versionNumber!: number;

  @ApiProperty({
    description: 'ReactFlow graph definition snapshot for this version: { nodes, edges, viewport }',
    type: 'object',
    additionalProperties: true,
    example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
  })
  @Column({ type: 'jsonb', nullable: false })
  data!: FlowGraph;

  @ApiPropertyOptional({
    description: 'Typed I/O contract derived from the FlowInputTrigger on save; null for legacy/non-callable versions.',
    type: 'object',
    additionalProperties: true,
    nullable: true,
  })
  @Column({ name: 'interface', type: 'jsonb', nullable: true })
  flowInterface!: FlowInterfaceDTO | null;

  @ApiProperty({ description: 'When this version was published; null for drafts', example: null, type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  publishedAt!: Date | null;

  @ApiProperty({ description: 'User id that authored this version', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  createdByUserId!: string;

  @ApiProperty({ description: 'User that authored this version (relation)', type: () => User })
  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'createdByUserId', referencedColumnName: 'userId' })
  createdByUser!: Relation<User>;

  @ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => StandardFields })
  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}

// ─── DTOs ────────────────────────────────────────────────────────────────────

export class FlowVersionRowDTO {
  @ApiProperty({ description: 'Unique flow-version identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  flowVersionId!: string;

  @ApiProperty({ description: 'Owning flow id', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  flowId!: string;

  @ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  organizationId!: string;

  @ApiProperty({ description: 'Monotonically-increasing version number per flow (1-based)', example: 1, type: Number })
  versionNumber!: number;

  @ApiPropertyOptional({ description: 'When this version was published; null for drafts', type: String, format: 'date-time', nullable: true })
  publishedAt!: Date | null;

  @ApiProperty({ description: 'User id that authored this version', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  createdByUserId!: string;

  @ApiPropertyOptional({ description: 'Standard createdDate; ISO 8601', type: String, format: 'date-time', nullable: true })
  createdAt!: Date | null;
}

/** Returned by GET /versions/:versionId — adds the graph payload. */
export class FlowVersionDetailDTO extends FlowVersionRowDTO {
  @ApiProperty({
    description: 'ReactFlow graph definition snapshot for this version',
    type: 'object',
    additionalProperties: true,
    example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
  })
  data!: FlowGraph;
}
