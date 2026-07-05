import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { ConsentFrequencyENUM } from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
import { ConsentNotice } from './consentNotice.entity.js';

/**
 * Append-only audit row. NEVER updated, NEVER deleted. Version bumps on the
 * notice invalidate old acks by version comparison, not by touching rows.
 *
 * `frequency` is denormalized from the notice at signing time so the
 * ONCE-dedup partial unique indexes can live on this table.
 */
@Entity('consent_acknowledgements')
@Index('uq_consent_acks_once_per_user', ['noticeId', 'noticeVersion', 'organizationId', 'userId'], {
  unique: true,
  where: `"frequency" = 'ONCE' AND "userId" IS NOT NULL`,
})
@Index('uq_consent_acks_once_org', ['noticeId', 'noticeVersion', 'organizationId'], {
  unique: true,
  where: `"frequency" = 'ONCE' AND "userId" IS NULL`,
})
@Index('ix_consent_acks_lookup', ['noticeId', 'organizationId', 'userId', 'createdAt'])
export class ConsentAcknowledgement {
  @ApiProperty({ type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  ackId!: string;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  noticeId!: string;

  @ManyToOne(() => ConsentNotice, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'noticeId', referencedColumnName: 'noticeId' })
  notice!: Relation<ConsentNotice>;

  @ApiProperty({ description: 'Notice version at signing time.', type: Number })
  @Column({ type: 'int', nullable: false })
  noticeVersion!: number;

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiPropertyOptional({
    description: 'The user bound by this ack. NULL for ORG-mode acks (the ack binds the whole org).',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  userId!: string | null;

  @ApiProperty({ description: 'Who clicked acknowledge. Differs from userId only in ORG mode.', type: String, format: 'uuid' })
  @Column({ type: 'uuid', nullable: false })
  ackedByUserId!: string;

  @ApiProperty({ description: 'Org role of the signer at signing time.', enum: RoleENUM, enumName: 'RoleENUM' })
  @Column({ type: 'varchar', length: 32, nullable: false })
  ackedByRole!: RoleENUM;

  @ApiProperty({ description: 'Notice frequency at signing time (denormalized for the ONCE-dedup indexes).', enum: ConsentFrequencyENUM })
  @Column({ type: 'enum', enum: ConsentFrequencyENUM, enumName: 'consent_frequency_enum', nullable: false })
  frequency!: ConsentFrequencyENUM;

  @ApiProperty({ type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
