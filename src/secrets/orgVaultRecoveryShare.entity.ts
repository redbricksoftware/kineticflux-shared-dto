import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

@Entity('org_vault_recovery_shares')
// M5: the (organizationId, shareIndex) composite serves organizationId-only
// lookups via its leftmost prefix; the standalone (organizationId) was redundant.
@Index(['organizationId', 'shareIndex'])
export class OrgVaultRecoveryShare {
  @ApiProperty({
    description: 'Recovery share primary key (UUID v7).',
    example: '01936c3a-5678-7000-8000-000000000002',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  shareId!: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: '0-indexed position in the share set (0 .. totalShares-1).',
    example: 0,
    type: Number,
  })
  @Column({ type: 'smallint', nullable: false })
  shareIndex!: number;

  @ApiProperty({
    description: 'Total number of shares (n) — stored for validation on reconstruct.',
    example: 5,
    type: Number,
  })
  @Column({ type: 'smallint', nullable: false })
  totalShares!: number;

  @ApiProperty({
    description: 'Required shares to reconstruct (m). Must be <= totalShares.',
    example: 3,
    type: Number,
  })
  @Column({ type: 'smallint', nullable: false })
  threshold!: number;

  @ApiPropertyOptional({
    description:
      'Optional holder identity (e.g. email of the person who received this share out-of-band). Platform never acts on this; purely admin record-keeping.',
    example: 'alice@example.com',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  holderHint?: string;

  // NOTE: NO encryptedShare COLUMN. The plaintext share is delivered exactly
  // once in the /initialize response and never stored. See spec §7.2.

  // M23: standardize onto the embedded StandardFields audit block, replacing the
  // bespoke `createdAt` column. createdDate is the createdAt successor.
  @ApiProperty({
    description: 'Standard audit fields (createdDate, updatedDate, deletedDate, modifiedByUser).',
    type: () => StandardFields,
  })
  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
