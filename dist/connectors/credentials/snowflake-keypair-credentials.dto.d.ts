/**
 * Credentials for a Snowflake key-pair ConnectorInstance
 * (authType=SNOWFLAKE_KEYPAIR).
 *
 * Key-pair authentication is the preferred method for service accounts and
 * automation; it avoids password rotation dependencies. The privateKey field
 * holds the PEM-encoded RSA private key (unencrypted or PKCS#8 encrypted —
 * the runner unwraps it before passing to the Snowflake driver). account is
 * the Snowflake account identifier (e.g. "acme-us-east-1" or "xy12345.us-east-1").
 *
 * Resolved envelope:
 * `{ authType: 'SNOWFLAKE_KEYPAIR', creds: { account, username, privateKey,
 *   database, warehouse, schema, role? } }`.
 */
export declare class SnowflakeKeypairCredentialsDTO {
    account: string;
    username: string;
    privateKey: string;
    database: string;
    warehouse: string;
    schema: string;
    role?: string;
}
