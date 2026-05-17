/**
 * Resolved credentials for a Google ConnectorInstance (authType=GOOGLE_OAUTH2).
 *
 * Stored to Vault when the OAuth popup callback completes, or when the user
 * pastes a BYO Google Cloud project credential through the JSON-paste fallback
 * (svc performs a one-shot refresh→access exchange before persisting so
 * grantedScopes is always populated). The `accessToken` + `accessTokenExpiresAt`
 * pair is best-effort caching — the runner refreshes from `refreshToken` on
 * miss, so callers should never assume the access token is still valid.
 *
 * `grantedScopes` is the source of truth for what the user actually consented
 * to. The runner checks `component.requiredScopes ⊆ grantedScopes` before
 * invoking build() and throws MissingScopesError with the diff if not.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 7
 */
export declare class GoogleOAuth2CredentialsDTO {
    refreshToken: string;
    clientId?: string;
    clientSecret?: string;
    accessToken?: string;
    accessTokenExpiresAt?: string;
    grantedScopes: string[];
}
