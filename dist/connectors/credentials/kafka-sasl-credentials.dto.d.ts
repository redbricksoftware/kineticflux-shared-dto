/**
 * Credentials for a Kafka SASL ConnectorInstance (authType=KAFKA_SASL).
 *
 * brokers is a comma-separated list of `host:port` pairs (e.g.
 * "broker1:9092,broker2:9092"). saslMechanism selects the authentication
 * algorithm; PLAIN is common for managed Kafka services (Confluent, MSK),
 * SCRAM variants are used for user/password-based key stretching. ssl enables
 * TLS on the broker connection; caCert is an optional PEM bundle for
 * self-signed or private CA certificates.
 *
 * Resolved envelope:
 * `{ authType: 'KAFKA_SASL', creds: { brokers, saslMechanism, username, password, ssl, caCert? } }`.
 */
export declare class KafkaSaslCredentialsDTO {
    brokers: string;
    saslMechanism: 'PLAIN' | 'SCRAM-SHA-256' | 'SCRAM-SHA-512';
    username: string;
    password: string;
    ssl: boolean;
    caCert?: string;
}
