import { PrimaryColumn } from 'typeorm';

// NOTE: the `DEFAULT uuidv7()` expression relies on the `pg_uuidv7` Postgres
// extension (https://github.com/fboulnois/pg_uuidv7). This extension MUST be
// present in every target database before the owning migration runs:
//
//   CREATE EXTENSION IF NOT EXISTS "pg_uuidv7";
//
// Required in: svc (`kineticflux` DB) and eval-svc (`kineticflux_eval` DB).
// The extension is idempotent (IF NOT EXISTS) so it is safe to include in the
// baseline InitialSchema migration for each service.
//
// App-side generation (uuidv7() from the `uuidv7` npm package) is the fallback
// for environments without the extension, but switching from DB-default to
// app-side generation is a deferred DDL decision — do NOT change this decorator
// without a coordinated migration that drops the column default.
export const PrimaryUuidV7Column = (columnName?: string) =>
  PrimaryColumn({
    name: columnName,
    type: 'uuid',
    default: () => 'uuidv7()',
  });
