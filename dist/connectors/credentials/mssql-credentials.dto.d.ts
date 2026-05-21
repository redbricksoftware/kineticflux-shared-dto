/**
 * Credentials for a SQL Server ConnectorInstance (authType=MSSQL_USERPASS).
 *
 * Six-field shape: server, port, database, username, password, encrypt.
 * server/port/database/username/encrypt are non-sensitive metadata; password
 * is the single Vault-backed secret.
 *
 * Field naming follows mssql idiom (`server` rather than `host`) and the
 * encrypt toggle replaces the postgres/mysql `ssl` mode select, since SQL
 * Server's TLS model is a boolean on the driver's options bag. Values are
 * stored as the strings `'true'` / `'false'` because CredentialSchemaDTO has
 * no `boolean` field type; the materialiser coerces to Boolean on resolve.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MSSQL_USERPASS', creds: { server, port, database, username,
 *   password, encrypt } }. Consuming components (database-query) instantiate
 * `mssql.ConnectionPool` per their per-component client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - server, port, database, username, encrypt → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export declare class MssqlCredentialsDTO {
    server: string;
    port: string;
    database: string;
    username: string;
    password: string;
    encrypt: string;
}
