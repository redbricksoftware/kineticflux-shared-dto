"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrgVaultRecoveryShare = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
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
    createdAt;
};
exports.OrgVaultRecoveryShare = OrgVaultRecoveryShare;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Recovery share primary key (UUID v7).',
        example: '01936c3a-5678-7000-8000-000000000002',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], OrgVaultRecoveryShare.prototype, "shareId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], OrgVaultRecoveryShare.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], OrgVaultRecoveryShare.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '0-indexed position in the share set (0 .. totalShares-1).',
        example: 0,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'smallint', nullable: false }),
    __metadata("design:type", Number)
], OrgVaultRecoveryShare.prototype, "shareIndex", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total number of shares (n) — stored for validation on reconstruct.',
        example: 5,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'smallint', nullable: false }),
    __metadata("design:type", Number)
], OrgVaultRecoveryShare.prototype, "totalShares", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Required shares to reconstruct (m). Must be <= totalShares.',
        example: 3,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'smallint', nullable: false }),
    __metadata("design:type", Number)
], OrgVaultRecoveryShare.prototype, "threshold", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional holder identity (e.g. email of the person who received this share out-of-band). Platform never acts on this; purely admin record-keeping.',
        example: 'alice@example.com',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], OrgVaultRecoveryShare.prototype, "holderHint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO datetime when the share record was created.',
        example: '2026-05-10T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false, default: () => 'NOW()' }),
    __metadata("design:type", Date)
], OrgVaultRecoveryShare.prototype, "createdAt", void 0);
exports.OrgVaultRecoveryShare = OrgVaultRecoveryShare = __decorate([
    (0, typeorm_1.Entity)('org_vault_recovery_shares'),
    (0, typeorm_1.Index)(['organizationId', 'shareIndex']),
    (0, typeorm_1.Index)(['organizationId'])
], OrgVaultRecoveryShare);
