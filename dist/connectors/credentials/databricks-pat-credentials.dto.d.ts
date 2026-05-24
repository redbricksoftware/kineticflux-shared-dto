/**
 * Credentials for a Databricks personal access token ConnectorInstance
 * (authType=DATABRICKS_PAT).
 *
 * host is the workspace URL (e.g. "https://adb-1234567890123456.7.azuredatabricks.net").
 * token is the Databricks personal access token generated via User Settings →
 * Developer → Access tokens. httpPath identifies the SQL warehouse or cluster
 * endpoint (e.g. "/sql/1.0/warehouses/abc123def456").
 *
 * Resolved envelope:
 * `{ authType: 'DATABRICKS_PAT', creds: { host, token, httpPath } }`.
 */
export declare class DatabricksPatCredentialsDTO {
    host: string;
    token: string;
    httpPath: string;
}
