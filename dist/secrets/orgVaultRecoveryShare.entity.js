var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
let OrgVaultRecoveryShare = class OrgVaultRecoveryShare {
    shareId;
    organizationId;
    organization;
    shareIndex;
    totalShares;
    threshold;
    holderHint;
    // NOTE: NO encryptedShare COLUMN. The plaintext share is delivered exactly
    // once in the /initialize response and never stored. See spec §7.2.
    // M23: standardize onto the embedded StandardFields audit block, replacing the
    // bespoke `createdAt` column. createdDate is the createdAt successor.
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Recovery share primary key (UUID v7).',
        example: '01936c3a-5678-7000-8000-000000000002',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], OrgVaultRecoveryShare.prototype, "shareId", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], OrgVaultRecoveryShare.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], OrgVaultRecoveryShare.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: '0-indexed position in the share set (0 .. totalShares-1).',
        example: 0,
        type: Number,
    }),
    Column({ type: 'smallint', nullable: false }),
    __metadata("design:type", Number)
], OrgVaultRecoveryShare.prototype, "shareIndex", void 0);
__decorate([
    ApiProperty({
        description: 'Total number of shares (n) — stored for validation on reconstruct.',
        example: 5,
        type: Number,
    }),
    Column({ type: 'smallint', nullable: false }),
    __metadata("design:type", Number)
], OrgVaultRecoveryShare.prototype, "totalShares", void 0);
__decorate([
    ApiProperty({
        description: 'Required shares to reconstruct (m). Must be <= totalShares.',
        example: 3,
        type: Number,
    }),
    Column({ type: 'smallint', nullable: false }),
    __metadata("design:type", Number)
], OrgVaultRecoveryShare.prototype, "threshold", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional holder identity (e.g. email of the person who received this share out-of-band). Platform never acts on this; purely admin record-keeping.',
        example: 'alice@example.com',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], OrgVaultRecoveryShare.prototype, "holderHint", void 0);
__decorate([
    ApiProperty({
        description: 'Standard audit fields (createdDate, updatedDate, deletedDate, modifiedByUser).',
        type: () => StandardFields,
    }),
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], OrgVaultRecoveryShare.prototype, "standardFields", void 0);
OrgVaultRecoveryShare = __decorate([
    Entity('org_vault_recovery_shares')
    // M5: the (organizationId, shareIndex) composite serves organizationId-only
    // lookups via its leftmost prefix; the standalone (organizationId) was redundant.
    ,
    Index(['organizationId', 'shareIndex'])
], OrgVaultRecoveryShare);
export { OrgVaultRecoveryShare };
