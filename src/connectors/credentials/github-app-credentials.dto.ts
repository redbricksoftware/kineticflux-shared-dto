import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a GitHub App ConnectorInstance (authType=GITHUB_APP).
 *
 * The runner uses appId + privateKey to sign a JWT, then exchanges it for a
 * short-lived installation access token scoped to installationId. All three
 * fields are stored in Vault.
 *
 * appId and installationId are stored as strings (numeric IDs from GitHub's
 * API) to avoid lossy float64 handling for large IDs.
 *
 * Resolved envelope:
 * `{ authType: 'GITHUB_APP', creds: { appId, privateKey, installationId } }`.
 */
export class GitHubAppCredentialsDTO {
  @ApiProperty({
    description: 'GitHub App numeric ID (shown in the App settings page). Stored as a string.',
    example: '123456',
  })
  @IsString()
  @Matches(/^\d+$/, { message: 'appId must be a numeric string' })
  @Length(1, 20)
  appId!: string;

  @ApiProperty({
    description: 'PEM-encoded RSA private key generated on the GitHub App settings page.',
    example: '-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAK...\n-----END RSA PRIVATE KEY-----',
  })
  @IsString()
  @Length(100, 16384)
  @Matches(/^-----BEGIN /m, { message: 'privateKey must be a PEM-encoded key' })
  privateKey!: string;

  @ApiProperty({
    description: 'GitHub App installation ID for the target org/user. Stored as a string.',
    example: '78901234',
  })
  @IsString()
  @Matches(/^\d+$/, { message: 'installationId must be a numeric string' })
  @Length(1, 20)
  installationId!: string;
}
