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
exports.OrganizationVault = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
const orgVaultStatus_enum_1 = require("../shared/enums/orgVaultStatus.enum");
let OrganizationVault = class OrganizationVault {
    orgVaultId;
    organizationId;
    organization;
    transitKeyName;
    kekVersion;
    status;
    canaryCiphertext;
    canaryExpected;
    vaultEntityId;
    pendingCanaryCiphertext;
    pendingKekVersion;
    rotatedAt;
    createdAt;
};
exports.OrganizationVault = OrganizationVault;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Organization vault primary key (UUID v7).',
        example: '01936c3a-1234-7000-8000-000000000001',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], OrganizationVault.prototype, "orgVaultId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id. One vault per organization.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], OrganizationVault.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The per-org Vault Transit key name, e.g. "org-kek-<organizationId>". Created once at initialize; never changes for the life of the org.',
        example: 'org-kek-11111111-2222-3333-4444-555555555555',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "transitKeyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current integer version of the Vault Transit key. Matches kekVersion on SecretRef. Incremented on each T_org rotation.',
        example: 1,
        type: Number,
        default: 1,
    }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: false, default: 1 }),
    __metadata("design:type", Number)
], OrganizationVault.prototype, "kekVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vault lifecycle status for this org.',
        enum: orgVaultStatus_enum_1.OrgVaultStatusENUM,
        enumName: 'OrgVaultStatusENUM',
        example: orgVaultStatus_enum_1.OrgVaultStatusENUM.UNINITIALIZED,
        default: orgVaultStatus_enum_1.OrgVaultStatusENUM.UNINITIALIZED,
    }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: orgVaultStatus_enum_1.OrgVaultStatusENUM,
        enumName: 'org_vault_status_enum',
        nullable: false,
        default: orgVaultStatus_enum_1.OrgVaultStatusENUM.UNINITIALIZED,
    }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Canary ciphertext: AES-256-GCM-encrypted under K_derived at initialization. Used by /verify-token to prove a supplied T_org derives to the expected K_derived. Stored as base64( nonce || ct || tag ).',
        example: 'base64encodedciphertexthere==',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "canaryCiphertext", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The fixed canary plaintext at initialization. Stored so the /verify-token constant-time comparison can match against a known value. Not secret — only the ability to produce it from the ciphertext proves K_derived.',
        example: 'kf-canary-v1',
        type: String,
        default: 'kf-canary-v1',
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false, default: 'kf-canary-v1' }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "canaryExpected", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Vault entity ID created at initialize for entity-templated policies.',
        example: 'vault-entity-id-here',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "vaultEntityId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Pending canary ciphertext set at rotation start. Lets /resume-rotation verify a supplied newToken matches the original rotation attempt K_derived_new. Cleared on completion.',
        example: 'base64encodedpendingciphertexthere==',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], OrganizationVault.prototype, "pendingCanaryCiphertext", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Pending KEK version set at rotation start. Cleared on completion.',
        example: 2,
        type: Number,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], OrganizationVault.prototype, "pendingKekVersion", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Timestamp of the last completed T_org rotation.',
        example: '2026-05-10T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Date)
], OrganizationVault.prototype, "rotatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO datetime when the vault record was created.',
        example: '2026-05-10T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false, default: () => 'NOW()' }),
    __metadata("design:type", Date)
], OrganizationVault.prototype, "createdAt", void 0);
exports.OrganizationVault = OrganizationVault = __decorate([
    (0, typeorm_1.Unique)('UQ_organization_vaults_org', ['organizationId']),
    (0, typeorm_1.Entity)('organization_vaults')
], OrganizationVault);
