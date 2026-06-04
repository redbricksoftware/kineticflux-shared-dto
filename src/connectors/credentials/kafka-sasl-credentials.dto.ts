import { IsBoolean, IsIn, IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicBrokerList } from '../../validators/isPublicBrokerList.validator.js';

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
export class KafkaSaslCredentialsDTO {
  @ApiProperty({
    description: 'Comma-separated list of Kafka broker addresses in host:port format.',
    example: 'broker1.example.com:9092,broker2.example.com:9092',
  })
  @IsString()
  @Length(1, 4096)
  @IsPublicBrokerList()
  brokers!: string;

  @ApiProperty({
    description: 'SASL authentication mechanism.',
    enum: ['PLAIN', 'SCRAM-SHA-256', 'SCRAM-SHA-512'],
    example: 'PLAIN',
  })
  @IsIn(['PLAIN', 'SCRAM-SHA-256', 'SCRAM-SHA-512'])
  saslMechanism!: 'PLAIN' | 'SCRAM-SHA-256' | 'SCRAM-SHA-512';

  @ApiProperty({
    description: 'SASL username.',
    example: 'my-kafka-user',
  })
  @IsString()
  @Length(1, 256)
  username!: string;

  @ApiProperty({
    description: 'SASL password.',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;

  @ApiProperty({
    description: 'Whether to use TLS/SSL for the broker connection.',
    example: true,
  })
  @IsBoolean()
  ssl!: boolean;

  @ApiPropertyOptional({
    description: 'PEM-encoded CA certificate bundle for self-signed or private CA certificates.',
  })
  @IsOptional()
  @IsString()
  @Length(1, 65536)
  caCert?: string;
}
