/**
 * Credentials for a MySQL ConnectorInstance (authType=MYSQL_USERPASS).
 *
 * Six-field shape, identical to PostgresCredentialsDTO: host, port, database,
 * username, password, ssl. host/port/database/username/ssl are non-sensitive
 * metadata; password is the single Vault-backed secret.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MYSQL_USERPASS', creds: { host, port, database, username,
 *   password, ssl } }. Consuming components (database-query) instantiate
 * `mysql2` clients per their per-component client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, database, username, ssl → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a string in the form (CredentialSchemaDTO has no
 * integer type today); the materialiser coerces to Number on resolve. `ssl`
 * is a `select` with `require` | `disable` values.
 *
 * Distinct envelope arm (MYSQL_USERPASS) from POSTGRES_USERPASS so the runner
 * resolver dispatches each driver to the correct client, even though the
 * field shape is byte-identical today.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export declare class MysqlCredentialsDTO {
    host: string;
    port: string;
    database: string;
    username: string;
    password: string;
    ssl: string;
}
