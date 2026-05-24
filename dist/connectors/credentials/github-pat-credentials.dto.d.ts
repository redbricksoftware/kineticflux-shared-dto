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
export declare class GitHubPatCredentialsDTO {
    token: string;
}
