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
  modifiedByUser: Relation<User>;
}
