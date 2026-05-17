/**
 * Input shape for the JSON-paste fallback when a deployment has not configured
 * the platform Google OAuth app (no GOOGLE_CLIENT_ID env). The user pastes
 * their own Google Cloud project's `client_id` + `client_secret` + a
 * pre-minted `refresh_token`; svc performs a one-shot refresh→access exchange
 * against Google's token endpoint, captures `grantedScopes` from the response,
 * and persists a full {@link GoogleOAuth2CredentialsDTO} to Vault.
 *
 * The platform OAuth-popup path does NOT use this DTO — it produces
 * {@link GoogleOAuth2CredentialsDTO} directly from the consent callback.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 7
 */
export declare class GoogleOAuth2CredentialsInputDTO {
    clientId: string;
    clientSecret: string;
    refreshToken: string;
}
