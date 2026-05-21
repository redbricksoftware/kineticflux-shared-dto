/**
 * Credentials for a Postgres ConnectorInstance (authType=POSTGRES_USERPASS).
 *
 * Six-field shape: host, port, database, username, password, ssl. host/port/
 * database/username/ssl are non-sensitive metadata; password is the single
 * Vault-backed secret.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'POSTGRES_USERPASS', creds: { host, port, database, username,
 *   password, ssl } }. Consuming components (database-query, vector-search
 * pgvector, rag pgvector) instantiate `pg.Client` per their per-component
 * client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, database, username, ssl → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a string in the form (CredentialSchemaDTO has no
 * integer type today); the materialiser in
 * connectorInstanceInternal.service.ts coerces to Number on resolve. `ssl`
 * is a `select` with `require` | `disable` values.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export declare class PostgresCredentialsDTO {
    host: string;
    port: string;
    database: string;
    username: string;
    password: string;
    ssl: string;
}
