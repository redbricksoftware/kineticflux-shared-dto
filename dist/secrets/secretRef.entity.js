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
exports.UpdateSecretRefDTO = exports.CreateSecretRefDTO = exports.SecretRef = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
const secretKind_enum_1 = require("../shared/enums/secretKind.enum");
const secretRefMigrationState_enum_1 = require("../shared/enums/secretRefMigrationState.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
// Partial unique index: an organization can have only ONE *active* SecretRef
// with a given name. Soft-deleted rows (isActive = false) are retained for
// audit purposes and intentionally excluded from the uniqueness constraint
// so that credential rotation (which creates a new active ref before
// soft-deleting the old) doesn't collide on the deterministic name.
let SecretRef = class SecretRef {
    secretRefId;
    organizationId;
    organization;
    name;
    kind;
    vaultPath;
    isActive;
    standardFields;
    wrappedDek;
    kekVersion;
    migrationState;
};
exports.SecretRef = SecretRef;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Secret reference primary key (UUID v4).',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], SecretRef.prototype, "secretRefId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    })
    // No standalone @Index here: the unique index UQ_secret_refs_org_name
    // (organizationId, name) covers org-only lookups via its leftmost prefix.
    ,
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], SecretRef.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing label for the secret. Unique per (organizationId, name).',
        example: 'Slack OAuth — Production',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Secret category. Used by pickers to filter to compatible kinds.',
        enum: secretKind_enum_1.SecretKindENUM,
        enumName: 'SecretKindENUM',
        example: secretKind_enum_1.SecretKindENUM.OAUTH_TOKEN,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: secretKind_enum_1.SecretKindENUM, nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vault path where the encrypted value is stored. The plaintext is never returned by the API.',
        example: 'kf/org/11111111-2222-3333-4444-555555555555/secret/7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "vaultPath", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Soft-disable flag. Inactive refs cannot be resolved by the runner; defaults to true on create.',
        example: true,
        type: Boolean,
        default: true,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SecretRef.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], SecretRef.prototype, "standardFields", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Base64-encoded ciphertext: AES-256-GCM-wrapped (under K_derived) DEK, further wrapped by Vault Transit under the per-org KEK. Null for pre-migration (Phase 1) refs.',
        example: 'vault:v1:base64encodedciphertexthere==',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SecretRef.prototype, "wrappedDek", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The integer version of the per-org Vault Transit key used to wrap the inner blob. Null for pre-migration refs.',
        example: 1,
        type: Number,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], SecretRef.prototype, "kekVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tracks per-ref migration progress from Phase 1 to Phase 2 envelope encryption.',
        enum: secretRefMigrationState_enum_1.SecretRefMigrationStateENUM,
        enumName: 'SecretRefMigrationStateENUM',
        example: secretRefMigrationState_enum_1.SecretRefMigrationStateENUM.PHASE1,
        default: secretRefMigrationState_enum_1.SecretRefMigrationStateENUM.PHASE1,
    }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: secretRefMigrationState_enum_1.SecretRefMigrationStateENUM,
        enumName: 'secret_ref_migration_state_enum',
        nullable: false,
        default: secretRefMigrationState_enum_1.SecretRefMigrationStateENUM.PHASE1,
    }),
    __metadata("design:type", String)
], SecretRef.prototype, "migrationState", void 0);
exports.SecretRef = SecretRef = __decorate([
    (0, typeorm_1.Index)('UQ_secret_refs_org_name', ['organizationId', 'name'], {
        unique: true,
        where: '"isActive" = true',
    })
    // A PHASE2 (fully envelope-encrypted) ref MUST carry both the wrapped DEK and
    // the KEK version it was wrapped under; a PHASE2 row with either NULL is a
    // corrupt/unresolvable secret. Enforced at the DB layer so no code path can
    // land such a row. Runtime enforcement (constraint creation) is owned by
    // Lane S (MIG — secret_refs table) and validated in its migration rehearsal.
    ,
    (0, typeorm_1.Check)('CK_secret_refs_phase2_envelope', `"migrationState" != 'PHASE2' OR ("wrappedDek" IS NOT NULL AND "kekVersion" IS NOT NULL)`),
    (0, typeorm_1.Entity)('secret_refs')
], SecretRef);
class CreateSecretRefDTO {
    name;
    kind;
    value;
}
exports.CreateSecretRefDTO = CreateSecretRefDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing label for the secret. Unique per (organizationId, name).',
        example: 'Slack OAuth — Production',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Secret category. Used by pickers to filter to compatible kinds.',
        enum: secretKind_enum_1.SecretKindENUM,
        enumName: 'SecretKindENUM',
        example: secretKind_enum_1.SecretKindENUM.API_KEY,
    }),
    (0, class_validator_1.IsEnum)(secretKind_enum_1.SecretKindENUM),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Plaintext UTF-8 value, max 64KB. Written to Vault server-side and never returned by any read endpoint.',
        example: '********',
        type: String,
        minLength: 1,
        maxLength: 65536,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 65536),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "value", void 0);
class UpdateSecretRefDTO {
    name;
}
exports.UpdateSecretRefDTO = UpdateSecretRefDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New human-readable label. Must remain unique per (organizationId, name).',
        example: 'Slack OAuth — Production (renamed)',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], UpdateSecretRefDTO.prototype, "name", void 0);
