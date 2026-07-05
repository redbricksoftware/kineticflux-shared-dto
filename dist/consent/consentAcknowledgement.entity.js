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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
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
let ConsentAcknowledgement = class ConsentAcknowledgement {
    ackId;
    noticeId;
    notice;
    noticeVersion;
    organizationId;
    organization;
    userId;
    ackedByUserId;
    ackedByRole;
    frequency;
    createdAt;
};
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ConsentAcknowledgement.prototype, "ackId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConsentAcknowledgement.prototype, "noticeId", void 0);
__decorate([
    ManyToOne(() => ConsentNotice, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'noticeId', referencedColumnName: 'noticeId' }),
    __metadata("design:type", Object)
], ConsentAcknowledgement.prototype, "notice", void 0);
__decorate([
    ApiProperty({ description: 'Notice version at signing time.', type: Number }),
    Column({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], ConsentAcknowledgement.prototype, "noticeVersion", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConsentAcknowledgement.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ConsentAcknowledgement.prototype, "organization", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'The user bound by this ack. NULL for ORG-mode acks (the ack binds the whole org).',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConsentAcknowledgement.prototype, "userId", void 0);
__decorate([
    ApiProperty({ description: 'Who clicked acknowledge. Differs from userId only in ORG mode.', type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConsentAcknowledgement.prototype, "ackedByUserId", void 0);
__decorate([
    ApiProperty({ description: 'Org role of the signer at signing time.', enum: RoleENUM, enumName: 'RoleENUM' }),
    Column({ type: 'varchar', length: 32, nullable: false }),
    __metadata("design:type", String)
], ConsentAcknowledgement.prototype, "ackedByRole", void 0);
__decorate([
    ApiProperty({ description: 'Notice frequency at signing time (denormalized for the ONCE-dedup indexes).', enum: ConsentFrequencyENUM }),
    Column({ type: 'enum', enum: ConsentFrequencyENUM, enumName: 'consent_frequency_enum', nullable: false }),
    __metadata("design:type", String)
], ConsentAcknowledgement.prototype, "frequency", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ConsentAcknowledgement.prototype, "createdAt", void 0);
ConsentAcknowledgement = __decorate([
    Entity('consent_acknowledgements'),
    Index('uq_consent_acks_once_per_user', ['noticeId', 'noticeVersion', 'organizationId', 'userId'], {
        unique: true,
        where: `"frequency" = 'ONCE' AND "userId" IS NOT NULL`,
    }),
    Index('uq_consent_acks_once_org', ['noticeId', 'noticeVersion', 'organizationId'], {
        unique: true,
        where: `"frequency" = 'ONCE' AND "userId" IS NULL`,
    }),
    Index('ix_consent_acks_lookup', ['noticeId', 'organizationId', 'userId', 'createdAt'])
], ConsentAcknowledgement);
export { ConsentAcknowledgement };
