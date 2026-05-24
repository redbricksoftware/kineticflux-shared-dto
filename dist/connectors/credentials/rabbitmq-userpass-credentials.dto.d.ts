/**
 * Credentials for a RabbitMQ ConnectorInstance (authType=RABBITMQ_USERPASS).
 *
 * host/port/username/vhost/ssl are stored in ConnectorInstance.metadata;
 * password and caCert are stored in Vault via SecretRef.
 *
 * Resolved envelope:
 * `{ authType: 'RABBITMQ_USERPASS', creds: { host, port, username, password,
 *   vhost, ssl, caCert? } }`.
 */
export declare class RabbitMqUserpassCredentialsDTO {
    host: string;
    port: number;
    username: string;
    password: string;
    vhost: string;
    ssl: boolean;
    caCert?: string;
}
