/**
 * Credentials supplied by the user in the SugarCRM connector modal.
 *
 * SugarCRM uses the OAuth2 password grant (server-to-server, no browser flow).
 * The user provides an instance URL plus their CRM username, password, and
 * optionally a client ID and client secret.
 *
 * Token endpoint (JSON POST body):
 *   `POST {instanceUrl}/rest/v11/oauth2/token`
 *   Body: `{ grant_type: 'password', client_id, client_secret, username, password, platform }`
 *   → `{ access_token, refresh_token, expires_in }`
 *
 * SSRF guard: `instanceUrl` is a user-supplied base URL (SugarCloud or
 * self-hosted). It is validated at BOTH the class-validator DTO layer (here)
 * AND inside the runner's `assertPublicUrl` call in `_shared.ts` (defense-in-depth).
 * The svc `enforceSchemaRegisteredUrlSsrfGuard` also applies a DNS-resolving guard
 * at connector-create time.
 *
 * Vault stores: `{ password, clientSecret? }` (password is always secret;
 * clientSecret is optional and secret when provided).
 * Instance metadata stores: `{ instanceUrl, username, clientId, platform? }`.
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT
 * on every flow run — they are never persisted in Vault.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'SUGARCRM_OAUTH2', creds: { instanceUrl, username, clientId, accessToken } }`.
 *
 * Docs: https://support.sugarcrm.com/Documentation/Sugar_Developer/Sugar_Developer_Guide/Integration/Web_Services/REST_API/
 */
export declare class SugarcrmOAuth2CredentialsDTO {
    instanceUrl: string;
    username: string;
    password: string;
    clientId?: string;
    clientSecret?: string;
    platform?: string;
}
