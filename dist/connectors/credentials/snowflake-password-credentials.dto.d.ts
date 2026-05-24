/**
 * Credentials for a Snowflake username/password ConnectorInstance
 * (authType=SNOWFLAKE_PASSWORD).
 *
 * Same shape as SnowflakeKeypairCredentialsDTO but uses a password instead of
 * a PEM private key. Suitable for interactive accounts or environments where
 * key-pair management is impractical. account is the Snowflake account
 * identifier (e.g. "acme-us-east-1" or "xy12345.us-east-1").
 *
 * Resolved envelope:
 * `{ authType: 'SNOWFLAKE_PASSWORD', creds: { account, username, password,
 *   database, warehouse, schema, role? } }`.
 */
export declare class SnowflakePasswordCredentialsDTO {
    account: string;
    username: string;
    password: string;
    database: string;
    warehouse: string;
    schema: string;
    role?: string;
}
