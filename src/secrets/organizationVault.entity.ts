import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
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

  // shared-dto-10-F1: transitKeyName is a crypto internal — mirrors SecretRef's
  // @Exclude()/@ApiHideProperty() discipline to prevent it from leaking into API
  // responses or the OpenAPI schema when the global ClassSerializerInterceptor runs.
  @ApiHideProperty()
  @Exclude()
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

  // shared-dto-10-F1: canaryCiphertext is a crypto internal — never expose in API
  // responses or the OpenAPI schema.
  @ApiHideProperty()
  @Exclude()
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

  // shared-dto-10-F1: vaultEntityId is a crypto internal — never expose in API
  // responses or the OpenAPI schema.
  @ApiHideProperty()
  @Exclude()
  @Column({ type: 'text', nullable: true })
  vaultEntityId?: string;

  // shared-dto-10-F1: pendingCanaryCiphertext is a crypto internal — never expose in
  // API responses or the OpenAPI schema.
  @ApiHideProperty()
  @Exclude()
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

  // RES-X-4 (K_derived sealed persistence): Transit-sealed K_derived, ciphertext
  // only. Written opportunistically by any path that already holds K_derived in
  // RAM (spec §5.5) and consumed by OrgVaultUnsealService.ensureUnsealed on a
  // cold-pod cache miss (spec §5.3) so a multi-replica svc self-heals without a
  // human re-running /verify-token on every pod. A crypto internal — never
  // expose in API responses or the OpenAPI schema (mirrors canaryCiphertext).
  @ApiHideProperty()
  @Exclude()
  @Column({ type: 'text', nullable: true })
  sealedKDerived?: string;

  // The kekVersion sealedKDerived unseals to. Must equal `kekVersion` for the
  // blob to be usable — a lagging value (mid-rotation, or a stale/rolled-back
  // row) fails closed to VAULT_LOCKED rather than being trusted (spec §5.3
  // step 3). Not secret, but internal bookkeeping — excluded like its sibling.
  @ApiHideProperty()
  @Exclude()
  @Column({ type: 'integer', nullable: true })
  sealedKekVersion?: number;

  // Name of the DEDICATED per-org Transit key ("org-unseal-<orgId>") the seal
  // blob above is encrypted under. Deliberately NOT org-kek-<orgId> — that key's
  // min_decryption_version advances on every rotation and would silently brick
  // auto-unseal for a blob sealed under a retired version (spec §5.1).
  @ApiHideProperty()
  @Exclude()
  @Column({ type: 'text', nullable: true })
  sealTransitKeyName?: string;

  @ApiProperty({
    description:
      'Per-org opt-out for K_derived auto-unseal (RES-X-4). When true (the default), svc may durably unseal this org on a cold pod using the Transit-sealed K_derived blob without a human re-running /verify-token — the operational trade is documented in the 2026-05-08 vault-isolation spec §1.2 (amended). When false, behavior is byte-for-byte identical to pre-RES-X-4: K_derived is RAM-only and every cold pod needs a human unlock. Pre-launch this is an ops-only lever (platform-admin route + column); no customer-facing toggle yet (ruling §8.4).',
    example: true,
    type: Boolean,
    default: true,
  })
  @Column({ type: 'boolean', nullable: false, default: true })
  autoUnsealEnabled!: boolean;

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
