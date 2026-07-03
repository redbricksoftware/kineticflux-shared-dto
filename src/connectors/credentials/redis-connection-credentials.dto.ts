import { IsBoolean, IsInt, IsOptional, IsString, Length, Max, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';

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
export class RedisConnectionCredentialsDTO {
  @ApiProperty({
    description: 'Redis server hostname or IP address.',
    example: 'redis.example.com',
  })
  @IsString()
  @Length(1, 255)
  @IsPublicHost()
  host!: string;

  @ApiProperty({
    description: 'Redis server port.',
    example: 6379,
  })
  @IsInt()
  @Min(1)
  @Max(65535)
  port!: number;

  @ApiPropertyOptional({
    description: 'Redis ACL username (Redis 6+). Leave empty for legacy AUTH (password-only).',
    example: 'default',
  })
  @IsOptional()
  @IsString()
  @Length(1, 256)
  username?: string;

  @ApiPropertyOptional({
    description: 'Redis password (AUTH).',
  })
  @IsOptional()
  @IsString()
  @Length(1, 1024)
  password?: string;

  @ApiProperty({
    description: 'Redis database index (0-15).',
    example: 0,
  })
  @IsInt()
  @Min(0)
  @Max(15)
  db!: number;

  @ApiProperty({
    description: 'Whether to use TLS/SSL for the Redis connection.',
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
