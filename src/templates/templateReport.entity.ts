import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../shared/enums/templateReport.enum.js';
import { Template } from './template.entity.js';

/**
 * Append-only report filing against a LIVE community template; staff-resolvable.
 * Spec 2026-07-04-community-templates-design.md §3.
 */
@Entity('template_reports')
@Index('uq_template_reports_open_per_user', ['templateId', 'reportedByUserId'], {
  unique: true,
  where: `"status" = 'OPEN'`,
})
@Index('ix_template_reports_template_status', ['templateId', 'status'])
export class TemplateReport {
  @ApiProperty({ format: 'uuid' })
  @PrimaryUuidV7Column()
  reportId!: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  templateId!: string;

  @ManyToOne(() => Template, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'templateId', referencedColumnName: 'templateId' })
  template!: Relation<Template>;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  reportedByUserId!: string;

  /** Reporter's org (threshold counts distinct orgs). */
  @ApiProperty({ format: 'uuid' })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ enum: TemplateReportReasonENUM })
  @Column({ type: 'enum', enum: TemplateReportReasonENUM, enumName: 'template_report_reason_enum', nullable: false })
  reason!: TemplateReportReasonENUM;

  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  note!: string | null;

  @ApiProperty({ enum: TemplateReportStatusENUM, default: TemplateReportStatusENUM.OPEN })
  @Column({
    type: 'enum',
    enum: TemplateReportStatusENUM,
    enumName: 'template_report_status_enum',
    default: TemplateReportStatusENUM.OPEN,
    nullable: false,
  })
  status!: TemplateReportStatusENUM;

  @ApiPropertyOptional({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: true })
  resolvedByUserId!: string | null;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
