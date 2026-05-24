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
export declare class GitHubAppCredentialsDTO {
    appId: string;
    privateKey: string;
    installationId: string;
}
