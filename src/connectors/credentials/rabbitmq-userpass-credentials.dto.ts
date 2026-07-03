import { IsBoolean, IsInt, IsOptional, IsString, Length, Max, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';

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
export class RabbitMqUserpassCredentialsDTO {
  @ApiProperty({
    description: 'RabbitMQ server hostname or IP address.',
    example: 'rabbitmq.example.com',
  })
  @IsString()
  @Length(1, 255)
  @IsPublicHost()
  host!: string;

  @ApiProperty({
    description: 'RabbitMQ AMQP port (5672 for plain, 5671 for TLS).',
    example: 5672,
  })
  @IsInt()
  @Min(1)
  @Max(65535)
  port!: number;

  @ApiProperty({
    description: 'RabbitMQ username.',
    example: 'guest',
  })
  @IsString()
  @Length(1, 256)
  username!: string;

  @ApiProperty({
    description: 'RabbitMQ password.',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;

  @ApiProperty({
    description: 'RabbitMQ virtual host. Use "/" for the default vhost.',
    example: '/',
  })
  @IsString()
  @Length(1, 256)
  vhost!: string;

  @ApiProperty({
    description: 'Whether to use TLS/SSL (AMQPS) for the RabbitMQ connection.',
    example: false,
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
