/**
 * Credentials supplied by the user in the Marketo Engage connector modal.
 *
 * Marketo uses server-to-server OAuth2 (client_credentials grant) — there
 * is NO browser-based authorization-code flow. The user pastes three values:
 *   - munchkinId   — per-customer identifier that determines the API base URL
 *                    (`https://{munchkinId}.mktorest.com/`). Format: `123-ABC-456`.
 *   - clientId     — OAuth2 client ID from Marketo Admin → LaunchPoint service.
 *   - clientSecret — OAuth2 client secret (sensitive; stored in Vault only).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. It is minted JIT
 * by svc during `testCredentials` and by the runner during `resolveCredentials`
 * via `GET /identity/oauth/token?grant_type=client_credentials&...`. The token
 * is never persisted in Vault.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'MARKETO_OAUTH2', creds: { munchkinId, clientId, clientSecret, accessToken } }`.
 *
 * Spec: Marketo REST API Authentication
 * https://developers.marketo.com/rest-api/authentication/
 */
export declare class MarketoOAuth2CredentialsDTO {
    munchkinId: string;
    clientId: string;
    clientSecret: string;
}
