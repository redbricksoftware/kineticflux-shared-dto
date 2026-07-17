import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Organization } from '../../auth/organization.entity.js';
import { User } from '../../auth/user.entity.js';
import { Flow } from '../../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../../shared/decorators/index.js';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';

@Entity({ name: 'flow_todo_items' })
@Index('ix_flow_todo_items_org', ['organizationId'])
@Index('ix_flow_todo_items_flow', ['flowId'])
export class FlowTodoItem {
  @ApiProperty({ description: 'Flow todo item primary key (UUID v7).', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  flowTodoItemId!: string;

  @ApiProperty({ description: 'Owning organization id.', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ description: 'Flow this item belongs to.', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  @ManyToOne(() => Flow, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  @ApiProperty({ description: 'Single-line item text.', type: String, maxLength: 500 })
  @Column({ type: 'varchar', length: 500, nullable: false })
  text!: string;

  @ApiProperty({ description: 'Whether the item is a todo or an idea.', enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' })
  @Column({ type: 'enum', enum: FlowTodoKindENUM, enumName: 'flow_todo_kind_enum' })
  kind!: FlowTodoKindENUM;

  @ApiProperty({ description: 'Fractional manual sort position among open items (drag inserts at midpoints).', type: Number })
  @Column({ type: 'double precision', nullable: false })
  sortOrder!: number;

  @ApiPropertyOptional({ description: 'When the item was checked off; null while open.', type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  completedAt!: Date | null;

  @ApiPropertyOptional({ description: 'User who checked the item off; null while open.', type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  completedByUserId!: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'completedByUserId', referencedColumnName: 'userId' })
  completedBy!: Relation<User> | null;

  @ApiProperty({ description: 'User who created the item.', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  createdByUserId!: string;

  @ManyToOne(() => User, { onDelete: 'RESTRICT', nullable: false })
  @JoinColumn({ name: 'createdByUserId', referencedColumnName: 'userId' })
  createdBy!: Relation<User>;

  @ApiProperty({ description: 'ISO timestamp when the row was created.', type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty({ description: 'ISO timestamp of the most recent update.', type: String, format: 'date-time' })
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
