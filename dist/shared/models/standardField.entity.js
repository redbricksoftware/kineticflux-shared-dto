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
// ─── StandardFields embedding ───────────────────────────────────────────────
//
// Nearly every entity (Flow, FlowRun, Template, Agent, …) embeds StandardFields via
// the `@Column(() => StandardFields, { prefix: false })` pattern (SecretAccessLog
// is the documented exception — it keeps a bespoke createdAt column). This is
// TypeORM's "embedded entity" pattern; the columns materialize flat into the
// owning table (`prefix: false` means no column-name prefix is prepended), so
// they appear as bare `createdDate` / `updatedDate` / `deletedDate` /
// `modifiedByUserId` columns.
//
// Consumers read the audit fields via `entity.standardFields.createdDate` (etc.).
//
// HISTORY (shared-dto-7, 2026-06-04): the `Agent` entity previously used
// `extends StandardFields` (the only entity that did). It was migrated to the
// embed pattern for consistency. The column layout is byte-identical between the
// two patterns under `prefix: false` — verified by dumping TypeORM's resolved
// `agents` column set before/after (no delta), so NO schema migration was
// required. The only consumer-visible change is field access:
// `agent.createdDate` → `agent.standardFields.createdDate`.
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
