/**
 * Credentials supplied by the user in the OneLogin connector modal.
 *
 * OneLogin uses server-to-server OAuth2 (client_credentials grant) with a
 * per-tenant subdomain that drives both the token endpoint and the API base URL.
 * The user provides three values:
 *   - subdomain    — tenant subdomain (e.g. `acme` for acme.onelogin.com).
 *                    Non-secret, stored on instance.metadata.
 *   - clientId     — OneLogin API client ID (non-secret, stored on instance.metadata).
 *   - clientSecret — OneLogin API client secret (sensitive; stored in Vault only).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret, JSON body):
 *   `POST https://{subdomain}.onelogin.com/auth/oauth2/v2/token`
 *   Headers: `Authorization: Basic base64("{clientId}:{clientSecret}")`
 *   Body:    `{"grant_type":"client_credentials"}`
 *
 * API base: `https://{subdomain}.onelogin.com`
 * Bearer format: `Authorization: Bearer {accessToken}` on all API calls.
 *
 * SSRF guard: `subdomain` MUST match `/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/i`
 * (or single-segment alphanumeric ≥2 chars) before being embedded in any URL.
 * This check is enforced at BOTH the class-validator DTO layer (here) AND inside
 * the runner's URL helpers (defense-in-depth).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted
 * JIT at test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ subdomain, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'ONELOGIN_OAUTH2', creds: { subdomain, clientId, clientSecret, accessToken } }`.
 *
 * Docs: https://developers.onelogin.com/api-docs/1/oauth20-tokens/generate-tokens-2
 */
export declare class OneloginOAuth2CredentialsDTO {
    subdomain: string;
    clientId: string;
    clientSecret: string;
}
