import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { Template } from './template.entity.js';

/**
 * Thumbs-up rating: row existence = 👍, delete = retract (v1; spec §3).
 * No organizationId by design — ratings are per-user, cross-org.
 */
@Entity('template_ratings')
@Index('uq_template_ratings_user', ['templateId', 'userId'], { unique: true })
export class TemplateRating {
  @ApiProperty({ format: 'uuid' })
  @PrimaryUuidV7Column()
  ratingId!: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  templateId!: string;

  @ManyToOne(() => Template, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'templateId', referencedColumnName: 'templateId' })
  template!: Relation<Template>;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  userId!: string;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
