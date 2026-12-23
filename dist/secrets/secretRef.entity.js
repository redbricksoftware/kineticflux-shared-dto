var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Check, Column, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { SecretKindENUM } from '../shared/enums/secretKind.enum.js';
import { SecretMadeForENUM } from '../shared/enums/secretMadeFor.enum.js';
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
    // What svc made this secret for; null when a person made it. Decides what may
    // read it: a flow or another connection must not get what svc made for
    // something else. Set when the row is created and never changed. The API says
    // `bindable` instead.
    madeFor;
    // Vault-routing internals — never serialized in responses.
    vaultPath;
    isActive;
    allowedOnAgents;
    standardFields;
    // Vault-routing internals — never serialized in responses.
    wrappedDek;
    // Vault-routing internals — never serialized in responses.
    kekVersion;
    // Vault-routing internals — never serialized in responses.
    // KV-v2 version number of the retained PLAINTEXT value that still awaits
    // `kv destroy` after this ref's PHASE1→PHASE2 migration. Set atomically with
    // the PHASE2 commit; cleared once the destroy is confirmed (inline
    // best-effort in the migration task, or by the migration sweeper's retry).
    // Non-NULL means the pre-migration plaintext is still readable in Vault's
    // version history (spec §8.5 step 3).
    pendingKvDestroyVersion;
    migrationState;
};
__decorate([
    ApiProperty({
        description: 'Secret reference primary key (UUID v7).',
        example: '018f1a2b-3c4d-7e5f-9c0d-1e2f3a4b5c6d',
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
    Column({ type: 'enum', enum: SecretKindENUM, enumName: 'secret_kind_enum', nullable: false }),
    __metadata("design:type", String)
], SecretRef.prototype, "kind", void 0);
__decorate([
    Exclude(),
    ApiHideProperty(),
    Column({ type: 'enum', enum: SecretMadeForENUM, enumName: 'secret_made_for_enum', nullable: true }),
    __metadata("design:type", Object)
], SecretRef.prototype, "madeFor", void 0);
__decorate([
    Exclude(),
    ApiHideProperty(),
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
    ApiProperty({
        description: 'Whether a flow that runs on an on-prem agent may use this secret: its value then leaves the cloud.',
        example: false,
        type: Boolean,
        default: false,
    }),
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], SecretRef.prototype, "allowedOnAgents", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], SecretRef.prototype, "standardFields", void 0);
__decorate([
    Exclude(),
    ApiHideProperty(),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SecretRef.prototype, "wrappedDek", void 0);
__decorate([
    Exclude(),
    ApiHideProperty(),
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], SecretRef.prototype, "kekVersion", void 0);
__decorate([
    Exclude(),
    ApiHideProperty(),
    Column({ type: 'integer', nullable: true }),
    __metadata("design:type", Object)
], SecretRef.prototype, "pendingKvDestroyVersion", void 0);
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
    Check('CK_secret_refs_phase2_envelope', `"migrationState" != 'PHASE2' OR ("wrappedDek" IS NOT NULL AND "kekVersion" IS NOT NULL)`)
    // A retained plaintext KV version awaiting destroy can only exist on a PHASE2
    // row: the marker is set by the same UPDATE that commits PHASE2, and every
    // rollback to PHASE1 clears it in the same UPDATE.
    ,
    Check('CK_secret_refs_pending_destroy_phase2', `"pendingKvDestroyVersion" IS NULL OR "migrationState" = 'PHASE2'`),
    Entity('secret_refs')
], SecretRef);
export { SecretRef };
