/**
 * Credentials for a Redis ConnectorInstance (authType=REDIS_CONNECTION).
 *
 * host/port/username/db/ssl are stored in ConnectorInstance.metadata;
 * password and caCert are stored in Vault via SecretRef.
 *
 * Resolved envelope:
 * `{ authType: 'REDIS_CONNECTION', creds: { host, port, username?, password?,
 *   db, ssl, caCert? } }`.
 */
export declare class RedisConnectionCredentialsDTO {
    host: string;
    port: number;
    username?: string;
    password?: string;
    db: number;
    ssl: boolean;
    caCert?: string;
}
