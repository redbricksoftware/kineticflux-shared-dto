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
import { Check, Column, CreateDateColumn, Entity, Index, UpdateDateColumn } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { ConsentAckModeENUM, ConsentFeatureKeyENUM, ConsentFrequencyENUM, ConsentGateTypeENUM, ConsentNoticeStatusENUM, } from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
let ConsentNotice = class ConsentNotice {
    noticeId;
    key;
    title;
    body;
    version;
    gateType;
    featureKey;
    ackMode;
    minAckRole;
    targetRoles;
    frequency;
    everyTimeTtlHours;
    status;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty({ description: 'Consent notice primary key.', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ConsentNotice.prototype, "noticeId", void 0);
__decorate([
    ApiProperty({ description: 'Stable unique slug, e.g. community-templates-disclaimer.', type: String, maxLength: 128 }),
    Index('uq_consent_notices_key', { unique: true }),
    Column({ type: 'varchar', length: 128, nullable: false }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "key", void 0);
__decorate([
    ApiProperty({ description: 'Title shown in the consent modal.', type: String, maxLength: 255 }),
    Column({ type: 'varchar', length: 255, nullable: false }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "title", void 0);
__decorate([
    ApiProperty({ description: 'Markdown body rendered (sanitized) in the consent modal.', type: String }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "body", void 0);
__decorate([
    ApiProperty({ description: 'Notice version. Bumped explicitly; prior-version acks stop satisfying the gate.', type: Number }),
    Column({ type: 'int', nullable: false, default: 1 }),
    __metadata("design:type", Number)
], ConsentNotice.prototype, "version", void 0);
__decorate([
    ApiProperty({ enum: ConsentGateTypeENUM, enumName: 'ConsentGateTypeENUM' }),
    Column({ type: 'enum', enum: ConsentGateTypeENUM, enumName: 'consent_gate_type_enum', nullable: false }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "gateType", void 0);
__decorate([
    ApiPropertyOptional({ enum: ConsentFeatureKeyENUM, enumName: 'ConsentFeatureKeyENUM', nullable: true }),
    Column({ type: 'enum', enum: ConsentFeatureKeyENUM, enumName: 'consent_feature_key_enum', nullable: true }),
    __metadata("design:type", Object)
], ConsentNotice.prototype, "featureKey", void 0);
__decorate([
    ApiProperty({ enum: ConsentAckModeENUM, enumName: 'ConsentAckModeENUM' }),
    Column({ type: 'enum', enum: ConsentAckModeENUM, enumName: 'consent_ack_mode_enum', nullable: false }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "ackMode", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ORG mode only: minimum org role allowed to sign on behalf of the org.',
        enum: RoleENUM,
        enumName: 'RoleENUM',
        nullable: true,
    }),
    Column({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], ConsentNotice.prototype, "minAckRole", void 0);
__decorate([
    ApiProperty({
        description: 'Org roles bound by this notice. Empty array = all org roles.',
        enum: RoleENUM,
        isArray: true,
    }),
    Column({ type: 'jsonb', nullable: false, default: () => `'[]'::jsonb` }),
    __metadata("design:type", Array)
], ConsentNotice.prototype, "targetRoles", void 0);
__decorate([
    ApiProperty({ enum: ConsentFrequencyENUM, enumName: 'ConsentFrequencyENUM' }),
    Column({ type: 'enum', enum: ConsentFrequencyENUM, enumName: 'consent_frequency_enum', nullable: false }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "frequency", void 0);
__decorate([
    ApiProperty({ description: 'EVERY_TIME only: server-side max ack age in hours.', type: Number, default: 24 }),
    Column({ type: 'int', nullable: false, default: 24 }),
    __metadata("design:type", Number)
], ConsentNotice.prototype, "everyTimeTtlHours", void 0);
__decorate([
    ApiProperty({ enum: ConsentNoticeStatusENUM, enumName: 'ConsentNoticeStatusENUM' }),
    Index('ix_consent_notices_status'),
    Column({
        type: 'enum',
        enum: ConsentNoticeStatusENUM,
        enumName: 'consent_notice_status_enum',
        nullable: false,
        default: ConsentNoticeStatusENUM.DRAFT,
    }),
    __metadata("design:type", String)
], ConsentNotice.prototype, "status", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ConsentNotice.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ConsentNotice.prototype, "updatedAt", void 0);
ConsentNotice = __decorate([
    Entity('consent_notices'),
    Check('ck_consent_notice_feature_coherence', `("gateType" = 'FEATURE' AND "featureKey" IS NOT NULL)
   OR ("gateType" = 'APP_WIDE' AND "featureKey" IS NULL)`),
    Check('ck_consent_notice_every_time_feature', `NOT ("frequency" = 'EVERY_TIME' AND "gateType" = 'APP_WIDE')`),
    Check('ck_consent_notice_org_min_role', `("ackMode" = 'ORG' AND "minAckRole" IS NOT NULL)
   OR ("ackMode" = 'PER_USER' AND "minAckRole" IS NULL)`)
], ConsentNotice);
export { ConsentNotice };
