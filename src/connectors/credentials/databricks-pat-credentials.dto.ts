import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicHostname } from '../../validators/isPublicHostname.validator.js';

/**
 * Credentials for a Databricks personal access token ConnectorInstance
 * (authType=DATABRICKS_PAT).
 *
 * host is the BARE workspace hostname (e.g. "adb-1234567890123456.7.azuredatabricks.net"):
 * svc's SSRF guard, the runner and the Databricks SDK each add the scheme themselves.
 * token is the Databricks personal access token generated via User Settings →
 * Developer → Access tokens. httpPath identifies the SQL warehouse or cluster
 * endpoint (e.g. "/sql/1.0/warehouses/abc123def456").
 *
 * Resolved envelope:
 * `{ authType: 'DATABRICKS_PAT', creds: { host, token, httpPath } }`.
 */
export class DatabricksPatCredentialsDTO {
  @ApiProperty({
    description: 'Databricks workspace hostname, without the https:// prefix.',
    example: 'adb-1234567890123456.7.azuredatabricks.net',
  })
  @IsPublicHostname()
  host!: string;

  @ApiProperty({
    description: 'Databricks personal access token (dapi* format). Azure tokens end in a "-<digit>" suffix.',
    example: 'dapi1234567890abcdef1234567890abcdef',
  })
  @IsString()
  @Length(10, 512)
  @Matches(/^dapi[a-f0-9]{32,}(-\d)?$/, {
    message: 'token must be a Databricks personal access token (dapi followed by 32+ lowercase hex chars and an optional "-<digit>" suffix)',
  })
  token!: string;

  @ApiProperty({
    description: 'HTTP path for the SQL warehouse or cluster endpoint.',
    example: '/sql/1.0/warehouses/abc123def456',
  })
  @IsString()
  @Length(1, 512)
  httpPath!: string;
}
