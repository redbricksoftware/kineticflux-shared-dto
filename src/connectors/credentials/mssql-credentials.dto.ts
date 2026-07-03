import { IsIn, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsValidTcpPort } from '../../validators/isValidTcpPort.validator.js';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';

/**
 * Credentials for a SQL Server ConnectorInstance (authType=MSSQL_USERPASS).
 *
 * Six-field shape: server, port, database, username, password, encrypt.
 * server/port/database/username/encrypt are non-sensitive metadata; password
 * is the single Vault-backed secret.
 *
 * Field naming follows mssql idiom (`server` rather than `host`) and the
 * encrypt toggle replaces the postgres/mysql `ssl` mode select, since SQL
 * Server's TLS model is a boolean on the driver's options bag. Values are
 * stored as the strings `'true'` / `'false'` because CredentialSchemaDTO has
 * no `boolean` field type; the materialiser coerces to Boolean on resolve.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MSSQL_USERPASS', creds: { server, port, database, username,
 *   password, encrypt } }. Consuming components (database-query) instantiate
 * `mssql.ConnectionPool` per their per-component client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - server, port, database, username, encrypt → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export class MssqlCredentialsDTO {
  @ApiProperty({
    description: 'SQL Server hostname.',
    example: 'sql.example.com',
  })
  @IsString()
  @Length(1, 255)
  @IsPublicHost()
  server!: string;

  @ApiProperty({
    description: 'SQL Server TCP port (1-65535). Stored as a numeric string in the form.',
    example: '1433',
  })
  @IsString()
  @Length(1, 5)
  @IsValidTcpPort()
  port!: string;

  @ApiProperty({
    description: 'SQL Server database name.',
    example: 'production',
  })
  @IsString()
  @Length(1, 128)
  database!: string;

  @ApiProperty({
    description: 'SQL Server login.',
    example: 'app_user',
  })
  @IsString()
  @Length(1, 128)
  username!: string;

  @ApiProperty({
    description: 'SQL Server password. Stored as a secret.',
    example: 'super-secret-password',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;

  @ApiProperty({
    description: 'Encrypt the connection (TLS). "true" enables TLS; "false" allows plaintext.',
    example: 'true',
  })
  @IsString()
  @IsIn(['true', 'false'])
  encrypt!: string;
}
