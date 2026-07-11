import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { Organization } from '../auth/organization.entity.js';
import { Template } from './template.entity.js';

/**
 * Per-org install ledger for COMMUNITY templates: one row per (template, org).
 * Row existence = "this org has installed this template at least once". The
 * unique index makes the counter increment idempotent per org — a template's
 * `installCount` therefore means "distinct orgs that have installed", not raw
 * instantiate events, which closes the client-supplied `basedOnTemplateId`
 * inflation vector (spec §5 counter; §12 hardening). No userId by design —
 * dedupe is per-org and spec §5 surfaces no per-user install tracking.
 */
@Entity('template_installs')
@Index('uq_template_installs_org', ['templateId', 'organizationId'], { unique: true })
export class TemplateInstall {
  @ApiProperty({ format: 'uuid' })
  @PrimaryUuidV7Column()
  installId!: string;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  templateId!: string;

  @ManyToOne(() => Template, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'templateId', referencedColumnName: 'templateId' })
  template!: Relation<Template>;

  @ApiProperty({ format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty()
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
