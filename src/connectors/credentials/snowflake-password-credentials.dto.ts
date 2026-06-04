import { IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Credentials for a Snowflake username/password ConnectorInstance
 * (authType=SNOWFLAKE_PASSWORD).
 *
 * Same shape as SnowflakeKeypairCredentialsDTO but uses a password instead of
 * a PEM private key. Suitable for interactive accounts or environments where
 * key-pair management is impractical. account is the Snowflake account
 * identifier (e.g. "acme-us-east-1" or "xy12345.us-east-1").
 *
 * Resolved envelope:
 * `{ authType: 'SNOWFLAKE_PASSWORD', creds: { account, username, password,
 *   database, warehouse, schema, role? } }`.
 */
export class SnowflakePasswordCredentialsDTO {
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
    description: 'Snowflake account password.',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;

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
