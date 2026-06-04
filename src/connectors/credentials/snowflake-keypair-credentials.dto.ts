import { IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Credentials for a Snowflake key-pair ConnectorInstance
 * (authType=SNOWFLAKE_KEYPAIR).
 *
 * Key-pair authentication is the preferred method for service accounts and
 * automation; it avoids password rotation dependencies. The privateKey field
 * holds the PEM-encoded RSA private key (unencrypted or PKCS#8 encrypted —
 * the runner unwraps it before passing to the Snowflake driver). account is
 * the Snowflake account identifier (e.g. "acme-us-east-1" or "xy12345.us-east-1").
 *
 * Resolved envelope:
 * `{ authType: 'SNOWFLAKE_KEYPAIR', creds: { account, username, privateKey,
 *   database, warehouse, schema, role? } }`.
 */
export class SnowflakeKeypairCredentialsDTO {
  @ApiProperty({
    description: 'Snowflake account identifier (e.g. "acme-us-east-1" or the legacy "xy12345" form).',
    example: 'acme-us-east-1',
  })
  @IsString()
  @Length(1, 256)
  account!: string;

  @ApiProperty({
    description: 'Snowflake username.',
    example: 'KINETICFLUX_SVC',
  })
  @IsString()
  @Length(1, 256)
  username!: string;

  @ApiProperty({
    description: 'PEM-encoded RSA private key (unencrypted PKCS#8 preferred).',
    example: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9...\n-----END PRIVATE KEY-----',
  })
  @IsString()
  @Length(100, 16384)
  @Matches(/^-----BEGIN /m, { message: 'privateKey must be a PEM-encoded key' })
  privateKey!: string;

  @ApiProperty({
    description: 'Default Snowflake database name.',
    example: 'MY_DATABASE',
  })
  @IsString()
  @Length(1, 256)
  database!: string;

  @ApiProperty({
    description: 'Snowflake virtual warehouse to use for query execution.',
    example: 'COMPUTE_WH',
  })
  @IsString()
  @Length(1, 256)
  warehouse!: string;

  @ApiProperty({
    description: 'Default schema within the database.',
    example: 'PUBLIC',
  })
  @IsString()
  @Length(1, 256)
  schema!: string;

  @ApiPropertyOptional({
    description: 'Snowflake role to assume after connecting. Defaults to the user\'s default role if omitted.',
    example: 'SYSADMIN',
  })
  @IsOptional()
  @IsString()
  @Length(1, 256)
  role?: string;
}
