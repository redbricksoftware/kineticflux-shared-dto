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
import { IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { Check, Column, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { SecretKindENUM } from '../shared/enums/secretKind.enum.js';
import { SecretRefMigrationStateENUM } from '../shared/enums/secretRefMigrationState.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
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
__decorate([
    ApiProperty({
        description: 'Secret reference primary key (UUID v4).',
        example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], SecretRef.prototype, "secretRefId", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    })
    // No standalone @Index here: the unique index UQ_secret_refs_org_name
    // (organizationId, name) covers org-only lookups via its leftmost prefix.
    ,
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], SecretRef.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing label for the secret. Unique per (organizationId, name).',
        example: 'Slack OAuth — Production',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'Secret category. Used by pickers to filter to compatible kinds.',
        enum: SecretKindENUM,
        enumName: 'SecretKindENUM',
        example: SecretKindENUM.OAUTH_TOKEN,
    }),
    Column({ type: 'enum', enum: SecretKindENUM, nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'Vault path where the encrypted value is stored. The plaintext is never returned by the API.',
        example: 'kf/org/11111111-2222-3333-4444-555555555555/secret/7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "vaultPath", void 0);
__decorate([
    ApiProperty({
        description: 'Soft-disable flag. Inactive refs cannot be resolved by the runner; defaults to true on create.',
        example: true,
        type: Boolean,
        default: true,
    }),
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SecretRef.prototype, "isActive", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], SecretRef.prototype, "standardFields", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Base64-encoded ciphertext: AES-256-GCM-wrapped (under K_derived) DEK, further wrapped by Vault Transit under the per-org KEK. Null for pre-migration (Phase 1) refs.',
        example: 'vault:v1:base64encodedciphertexthere==',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SecretRef.prototype, "wrappedDek", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'The integer version of the per-org Vault Transit key used to wrap the inner blob. Null for pre-migration refs.',
        example: 1,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], SecretRef.prototype, "kekVersion", void 0);
__decorate([
    ApiProperty({
        description: 'Tracks per-ref migration progress from Phase 1 to Phase 2 envelope encryption.',
        enum: SecretRefMigrationStateENUM,
        enumName: 'SecretRefMigrationStateENUM',
        example: SecretRefMigrationStateENUM.PHASE1,
        default: SecretRefMigrationStateENUM.PHASE1,
    }),
    Column({
        type: 'enum',
        enum: SecretRefMigrationStateENUM,
        enumName: 'secret_ref_migration_state_enum',
        nullable: false,
        default: SecretRefMigrationStateENUM.PHASE1,
    }),
    __metadata("design:type", String)
], SecretRef.prototype, "migrationState", void 0);
SecretRef = __decorate([
    Index('UQ_secret_refs_org_name', ['organizationId', 'name'], {
        unique: true,
        where: '"isActive" = true',
    })
    // A PHASE2 (fully envelope-encrypted) ref MUST carry both the wrapped DEK and
    // the KEK version it was wrapped under; a PHASE2 row with either NULL is a
    // corrupt/unresolvable secret. Enforced at the DB layer so no code path can
    // land such a row. Runtime enforcement (constraint creation) is owned by
    // Lane S (MIG — secret_refs table) and validated in its migration rehearsal.
    ,
    Check('CK_secret_refs_phase2_envelope', `"migrationState" != 'PHASE2' OR ("wrappedDek" IS NOT NULL AND "kekVersion" IS NOT NULL)`),
    Entity('secret_refs')
], SecretRef);
export { SecretRef };
export class CreateSecretRefDTO {
    name;
    kind;
    value;
}
__decorate([
    ApiProperty({
        description: 'User-facing label for the secret. Unique per (organizationId, name).',
        example: 'Slack OAuth — Production',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    IsString(),
    Length(1, 100),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'Secret category. Used by pickers to filter to compatible kinds.',
        enum: SecretKindENUM,
        enumName: 'SecretKindENUM',
        example: SecretKindENUM.API_KEY,
    }),
    IsEnum(SecretKindENUM),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'Plaintext UTF-8 value, max 64KB. Written to Vault server-side and never returned by any read endpoint.',
        example: '********',
        type: String,
        minLength: 1,
        maxLength: 65536,
    }),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], CreateSecretRefDTO.prototype, "value", void 0);
export class UpdateSecretRefDTO {
    name;
}
__decorate([
    ApiPropertyOptional({
        description: 'New human-readable label. Must remain unique per (organizationId, name).',
        example: 'Slack OAuth — Production (renamed)',
        type: String,
        minLength: 1,
        maxLength: 100,
    }),
    IsString(),
    IsOptional(),
    Length(1, 100),
    __metadata("design:type", String)
], UpdateSecretRefDTO.prototype, "name", void 0);
