import { PrimaryColumn } from 'typeorm';

// P1 (Postgres 18): `uuidv7()` is now a BUILT-IN server function (RFC 9562) — the
// `DEFAULT uuidv7()` expression resolves natively, so the third-party `pg_uuidv7`
// extension is no longer required and the baseline migrations no longer
// `CREATE EXTENSION pg_uuidv7`. The SQL is unchanged; only the dependency is gone.
//
// uuidv7 PKs are time-ordered, so inserts append to the right edge of the btree
// (no random page splits, better cache locality) — the single most important
// choice for a high-insert schema, kept intact here.
//
// App-side generation (uuidv7() = uuid@14's v7, re-exported as `uuidv7` from
// shared/uuid.ts, used by the @BeforeInsert fallbacks) covers any path where
// TypeORM pre-assigns the id, and stays consistent with the DB-side default.
export const PrimaryUuidV7Column = (columnName?: string) =>
  PrimaryColumn({
    name: columnName,
    type: 'uuid',
    default: () => 'uuidv7()',
  });
