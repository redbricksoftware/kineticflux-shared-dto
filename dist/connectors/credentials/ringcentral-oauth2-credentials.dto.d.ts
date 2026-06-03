/**
 * RingCentral OAuth2 credential — DTO for the fields stored in the credential modal.
 *
 * Split:
 *   - instance.metadata: environment ('sandbox'|'production'), accountId, extensionId
 *   - Vault (SecretRef): accessToken, refreshToken
 *
 * The `environment` toggle controls the API base URL:
 *   sandbox:    https://platform.devtest.ringcentral.com
 *   production: https://platform.ringcentral.com
 *
 * accountId and extensionId are discovered via
 *   GET /restapi/v1.0/account/~/extension/~
 * immediately after the OAuth token exchange.
 *
 * Access tokens are short-lived (~1 hour); refresh tokens are ~7 days and rotate.
 * v1 deferred-refresh policy: stale tokens force re-connect via the OAuth modal.
 *
 * Resolved envelope:
 * `{ authType: 'RINGCENTRAL_OAUTH2', creds: { environment, accountId, extensionId, accessToken, refreshToken } }`.
 */
export declare enum RingcentralEnvironmentENUM {
    SANDBOX = "sandbox",
    PRODUCTION = "production"
}
export declare class RingcentralOAuth2CredentialsDTO {
    environment: RingcentralEnvironmentENUM;
    accessToken: string;
    refreshToken: string;
    accountId: string;
    extensionId: string;
}
