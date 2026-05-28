import { CreateDateColumn, DeleteDateColumn, JoinColumn, ManyToOne, Relation, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth';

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

  @ManyToOne(() => User, (entity) => entity.userId)
  @JoinColumn({ name: 'modifiedByUserId', referencedColumnName: 'userId' })
  modifiedByUser: Relation<User>;
}
