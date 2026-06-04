import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a GitHub personal access token ConnectorInstance
 * (authType=GITHUB_PAT).
 *
 * Supports both classic tokens (ghp_*) and fine-grained tokens (github_pat_*).
 * The runner passes this as a Bearer token in the Authorization header against
 * api.github.com.
 *
 * Resolved envelope:
 * `{ authType: 'GITHUB_PAT', creds: { token } }`.
 */
export class GitHubPatCredentialsDTO {
  @ApiProperty({
    description: 'GitHub personal access token (classic ghp_* or fine-grained github_pat_*).',
    example: 'ghp_abcdefghijklmnopqrstuvwxyz0123456789AB',
  })
  @IsString()
  @Length(10, 256)
  token!: string;
}
