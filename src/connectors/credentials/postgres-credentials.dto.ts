import { IsIn, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsValidTcpPort } from '../../validators/isValidTcpPort.validator.js';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';

/**
 * Credentials for a Postgres ConnectorInstance (authType=POSTGRES_USERPASS).
 *
 * Six-field shape: host, port, database, username, password, ssl. host/port/
 * database/username/ssl are non-sensitive metadata; password is the single
 * Vault-backed secret.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'POSTGRES_USERPASS', creds: { host, port, database, username,
 *   password, ssl } }. Consuming components (database-query, vector-search
 * pgvector, rag pgvector) instantiate `pg.Client` per their per-component
 * client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, database, username, ssl → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a string in the form (CredentialSchemaDTO has no
 * integer type today); the materialiser in
 * connectorInstanceInternal.service.ts coerces to Number on resolve. `ssl`
 * is a `select` with `require` | `disable` values.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export class PostgresCredentialsDTO {
  @ApiProperty({
    description: 'Postgres server hostname.',
    example: 'db.example.com',
  })
  @IsString()
  @Length(1, 255)
  @IsPublicHost()
  host!: string;

  @ApiProperty({
    description: 'Postgres TCP port (1-65535). Stored as a numeric string in the form.',
    example: '5432',
  })
  @IsString()
  @Length(1, 5)
  @IsValidTcpPort()
  port!: string;

  @ApiProperty({
    description: 'Postgres database name.',
    example: 'production',
  })
  @IsString()
  @Length(1, 128)
  database!: string;

  @ApiProperty({
    description: 'Postgres user.',
    example: 'app_user',
  })
  @IsString()
  @Length(1, 128)
  username!: string;

  @ApiProperty({
    description: 'Postgres user password. Stored as a secret.',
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
