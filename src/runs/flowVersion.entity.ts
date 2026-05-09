import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { User } from '../auth/user.entity';
import { StandardFields } from '../shared/models/standardField.entity';
import type { FlowGraph } from './flow.entity';

@Entity('flow_versions')
@Unique(['flowId', 'versionNumber'])
export class FlowVersion {
  @PrimaryGeneratedColumn('uuid')
  flowVersionId: string;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  flowId: string;

  // Lazy arrow avoids circular-import at module evaluation time.
  // TypeORM resolves this at runtime after all modules have loaded.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  @ManyToOne(() => require('./flow.entity').Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow: Relation<unknown>;

  @Column({ type: 'integer', nullable: false })
  versionNumber: number;

  @Column({ type: 'jsonb', nullable: false })
  data: FlowGraph;

  @Column({ type: 'timestamptz', nullable: true })
  publishedAt: Date | null;

  @Column({ type: 'uuid', nullable: false })
  createdByUserId: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'createdByUserId', referencedColumnName: 'userId' })
  createdByUser: Relation<User>;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

// ─── DTOs ────────────────────────────────────────────────────────────────────

export class FlowVersionRowDTO {
  @ApiProperty({ format: 'uuid' })
  flowVersionId: string;

  @ApiProperty({ format: 'uuid' })
  flowId: string;

  @ApiProperty({ format: 'uuid' })
  organizationId: string;

  @ApiProperty()
  versionNumber: number;

  @ApiPropertyOptional({ nullable: true })
  publishedAt: Date | null;

  @ApiProperty({ format: 'uuid' })
  createdByUserId: string;

  @ApiPropertyOptional({ nullable: true })
  createdAt: Date | null;
}

/** Returned by GET /versions/:versionId — adds the graph payload. */
export class FlowVersionDetailDTO extends FlowVersionRowDTO {
  @ApiProperty()
  data: FlowGraph;
}
