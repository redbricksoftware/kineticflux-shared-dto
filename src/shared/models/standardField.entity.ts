import { CreateDateColumn, DeleteDateColumn, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
// `StandardFields` is embedded into nearly every entity, so it must be a leaf
// with no runtime entity imports. A thunk (`() => User`) would force ESM to
// eagerly evaluate user.entity, and user.entity eagerly embeds StandardFields
// back (`@Column(() => StandardFields)` design:type metadata) — a TDZ cycle
// under native ESM that CommonJS papered over by yielding `undefined`. The
// string relation target + type-only import keeps this module import-free of
// user.entity, breaking the cycle deterministically (TypeORM's documented
// circular-dependency pattern).
import type { User } from '../../auth/user.entity.js';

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

export abstract class StandardFields {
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
  @DeleteDateColumn({ type: 'timestamptz' })
  deletedDate?: Date;

  @CreateDateColumn({ name: 'createdDate', type: 'timestamptz' })
  createdDate?: Date;

  @UpdateDateColumn({ name: 'updatedDate', type: 'timestamptz' })
  updatedDate?: Date;

  @ManyToOne('User', (entity: User) => entity.userId)
  @JoinColumn({ name: 'modifiedByUserId', referencedColumnName: 'userId' })
  modifiedByUser!: Relation<User>;
}
