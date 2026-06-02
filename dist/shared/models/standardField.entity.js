var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { CreateDateColumn, DeleteDateColumn, JoinColumn, ManyToOne, UpdateDateColumn } from 'typeorm';
// ─── StandardFields embedding split ─────────────────────────────────────────
//
// There are two ways consumers use this class, and both are intentional:
//
// 1. `extends StandardFields` — used ONLY by the `Agent` entity. Agent has its
//    own dedicated table and owns the StandardFields columns at the top level of
//    that table. This is appropriate when the entity is a first-class root and
//    the columns must NOT be prefixed.
//
// 2. `@Column(() => StandardFields, { prefix: false })` — used by every other
//    entity (Flow, FlowRun, Template, etc.). This is TypeORM's "embedded entity"
//    pattern; the columns materialize flat into the owning table (prefix:false
//    means no column name prefix is prepended).
//
// The split arose because Agent was added after the embed pattern was already
// established and its author chose extends; they are semantically equivalent at
// the DB level. Consistency clean-up (migrate Agent to the embed pattern) is
// deferred — it requires a coordinated schema migration and svc query audit.
//
// IMPORTANT — `modifiedByUserId` FK materializes:
// The `modifiedByUser` ManyToOne relation defines a `@JoinColumn` that causes
// TypeORM to emit a `modifiedByUserId` UUID column in every owning table, even
// under the embed pattern. This column is present in svc's `InitialSchema`
// migration. A future `migration:generate` against a fresh DB SHOULD reproduce
// it; if it does not, check that the embed `@Column(() => StandardFields, …)`
// decorator is present and `prefix: false` is set on every affected entity.
export class StandardFields {
    // All audit timestamps are timestamptz (UTC instant), matching the Agent
    // entity reference shape. Bare @*DateColumn() defaults to `timestamp without
    // time zone`, which silently drops offset and mis-orders rows across DST /
    // multi-region writers. StandardFields is embedded into nearly every entity
    // across all three runtime DBs (svc `kineticflux`, token-svc, eval-svc
    // `kineticflux_eval`), so this change fans out to the createdDate/updatedDate/
    // deletedDate columns of EVERY table. Migration ownership is per-DB: Lane S
    // (svc tables), Lane T (token-svc tables), Lane E (eval-svc tables) each
    // ALTER COLUMN ... TYPE timestamptz USING (... AT TIME ZONE 'UTC') for their
    // own tables. See F4 handoff table.
    deletedDate;
    createdDate;
    updatedDate;
    modifiedByUser;
}
__decorate([
    DeleteDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], StandardFields.prototype, "deletedDate", void 0);
__decorate([
    CreateDateColumn({ name: 'createdDate', type: 'timestamptz' }),
    __metadata("design:type", Date)
], StandardFields.prototype, "createdDate", void 0);
__decorate([
    UpdateDateColumn({ name: 'updatedDate', type: 'timestamptz' }),
    __metadata("design:type", Date)
], StandardFields.prototype, "updatedDate", void 0);
__decorate([
    ManyToOne('User', (entity) => entity.userId),
    JoinColumn({ name: 'modifiedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], StandardFields.prototype, "modifiedByUser", void 0);
