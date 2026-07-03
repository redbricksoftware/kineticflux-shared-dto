import { IsIn, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsValidTcpPort } from '../../validators/isValidTcpPort.validator.js';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';

/**
 * Credentials for a MySQL ConnectorInstance (authType=MYSQL_USERPASS).
 *
 * Six-field shape, identical to PostgresCredentialsDTO: host, port, database,
 * username, password, ssl. host/port/database/username/ssl are non-sensitive
 * metadata; password is the single Vault-backed secret.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MYSQL_USERPASS', creds: { host, port, database, username,
 *   password, ssl } }. Consuming components (database-query) instantiate
 * `mysql2` clients per their per-component client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, database, username, ssl → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a string in the form (CredentialSchemaDTO has no
 * integer type today); the materialiser coerces to Number on resolve. `ssl`
 * is a `select` with `require` | `disable` values.
 *
 * Distinct envelope arm (MYSQL_USERPASS) from POSTGRES_USERPASS so the runner
 * resolver dispatches each driver to the correct client, even though the
 * field shape is byte-identical today.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export class MysqlCredentialsDTO {
  @ApiProperty({
    description: 'MySQL server hostname.',
    example: 'db.example.com',
  })
  @IsString()
  @Length(1, 255)
  @IsPublicHost()
  host!: string;

  @ApiProperty({
    description: 'MySQL TCP port (1-65535). Stored as a numeric string in the form.',
    example: '3306',
  })
  @IsString()
  @Length(1, 5)
  @IsValidTcpPort()
  port!: string;

  @ApiProperty({
    description: 'MySQL database name.',
    example: 'production',
  })
  @IsString()
  @Length(1, 128)
  database!: string;

  @ApiProperty({
    description: 'MySQL user.',
    example: 'app_user',
  })
  @IsString()
  @Length(1, 128)
  username!: string;

  @ApiProperty({
    description: 'MySQL user password. Stored as a secret.',
    example: 'super-secret-password',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;

  @ApiProperty({
    description: 'TLS connection mode. "require" enforces TLS; "disable" allows plaintext.',
    example: 'require',
  })
  @IsString()
  @IsIn(['require', 'disable'])
  ssl!: string;
}
