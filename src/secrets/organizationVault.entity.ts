import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { OrgVaultStatusENUM } from '../shared/enums/orgVaultStatus.enum.js';

@Unique('UQ_organization_vaults_org', ['organizationId'])
@Entity('organization_vaults')
export class OrganizationVault {
  @ApiProperty({
    description: 'Organization vault primary key (UUID v7).',
    example: '01936c3a-1234-7000-8000-000000000001',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  orgVaultId!: string;

  @ApiProperty({
    description: 'Owning organization id. One vault per organization.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  // M5: no @Index here — the class-level @Unique('UQ_organization_vaults_org',
  // ['organizationId']) already creates the unique btree on this column. The
  // former @Index({unique:true}) was a second, identical unique index.
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @OneToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description:
      'The per-org Vault Transit key name, e.g. "org-kek-<organizationId>". Created once at initialize; never changes for the life of the org.',
    example: 'org-kek-11111111-2222-3333-4444-555555555555',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  transitKeyName!: string;

  @ApiProperty({
    description:
      'Current integer version of the Vault Transit key. Matches kekVersion on SecretRef. Incremented on each T_org rotation.',
    example: 1,
    type: Number,
    default: 1,
  })
  @Column({ type: 'integer', nullable: false, default: 1 })
  kekVersion!: number;

  @ApiProperty({
    description: 'Vault lifecycle status for this org.',
    enum: OrgVaultStatusENUM,
    enumName: 'OrgVaultStatusENUM',
    example: OrgVaultStatusENUM.UNINITIALIZED,
    default: OrgVaultStatusENUM.UNINITIALIZED,
  })
  @Column({
    type: 'enum',
    enum: OrgVaultStatusENUM,
    enumName: 'org_vault_status_enum',
    nullable: false,
    default: OrgVaultStatusENUM.UNINITIALIZED,
  })
  status!: OrgVaultStatusENUM;

  @ApiPropertyOptional({
    description:
      'Canary ciphertext: AES-256-GCM-encrypted under K_derived at initialization. Used by /verify-token to prove a supplied T_org derives to the expected K_derived. Stored as base64( nonce || ct || tag ).',
    example: 'base64encodedciphertexthere==',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  canaryCiphertext?: string;

  @ApiProperty({
    description:
      'The fixed canary plaintext at initialization. Stored so the /verify-token constant-time comparison can match against a known value. Not secret — only the ability to produce it from the ciphertext proves K_derived.',
    example: 'kf-canary-v1',
    type: String,
    default: 'kf-canary-v1',
  })
  @Column({ type: 'text', nullable: false, default: 'kf-canary-v1' })
  canaryExpected!: string;

  @ApiPropertyOptional({
    description: 'Vault entity ID created at initialize for entity-templated policies.',
    example: 'vault-entity-id-here',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  vaultEntityId?: string;

  @ApiPropertyOptional({
    description:
      'Pending canary ciphertext set at rotation start. Lets /resume-rotation verify a supplied newToken matches the original rotation attempt K_derived_new. Cleared on completion.',
    example: 'base64encodedpendingciphertexthere==',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  pendingCanaryCiphertext?: string;

  @ApiPropertyOptional({
    description: 'Pending KEK version set at rotation start. Cleared on completion.',
    example: 2,
    type: Number,
    nullable: true,
  })
  @Column({ type: 'integer', nullable: true })
  pendingKekVersion?: number;

  @ApiPropertyOptional({
    description: 'Timestamp of the last completed T_org rotation.',
    example: '2026-05-10T12:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  rotatedAt?: Date;

  // M23: standardize onto the embedded StandardFields audit block (createdDate,
  // updatedDate, deletedDate, modifiedByUser) like every other svc entity,
  // replacing the bespoke `createdAt` column. createdDate is the createdAt
  // successor.
  @ApiProperty({
    description: 'Standard audit fields (createdDate, updatedDate, deletedDate, modifiedByUser).',
    type: () => StandardFields,
  })
  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
